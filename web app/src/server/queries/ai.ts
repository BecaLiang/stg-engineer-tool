import { AzureOpenAI } from "openai";
import { prisma } from 'wasp/server';
import { Prisma } from '@prisma/client';
import { getSpecificationCustomer } from '../utils';
import { getDownloadFileSignedURLFromS3 } from '../actions/s3Utils';

const openai = new AzureOpenAI({
  apiKey: process.env.AZURE_OPENAI_API_KEY,
  endpoint: process.env.AZURE_OPENAI_ENDPOINT,
  apiVersion: process.env.AZURE_OPENAI_API_VERSION,
});

export const refineDescription = async (args: { text: string; imageKeys?: string[] }, context: any) => {
  console.log('Image keys received:', {
    count: args.imageKeys?.length || 0,
    keys: args.imageKeys
  });

  // Build content array starting with text
  const content: any[] = [
    {
      type: "text",
      text: args.text
    }
  ];

  // Download and add images if provided
  if (args.imageKeys && args.imageKeys.length > 0) {
    for (const imageKey of args.imageKeys) {
      try {
        console.log(`Processing image key: ${imageKey}`);
        
        // Get download URL for the image
        const downloadUrl = await getDownloadFileSignedURLFromS3({ key: imageKey });
        console.log(`Generated download URL: ${downloadUrl ? 'SUCCESS' : 'FAILED'}`);
        
        if (downloadUrl) {
          console.log(`Fetching image from URL...`);
          
          // Fetch the image data
          const response = await fetch(downloadUrl);
          console.log(`Fetch response status: ${response.status}, ok: ${response.ok}`);
          
          if (response.ok) {
            const imageBuffer = await response.arrayBuffer();
            const base64Image = Buffer.from(imageBuffer).toString('base64');
            
            // Determine MIME type from the response headers or default to JPEG
            let contentType = response.headers.get('content-type') || 'image/jpeg';
            
            // Ensure we have a valid image content type
            if (!contentType.startsWith('image/')) {
              // Try to infer from file extension
              const extension = imageKey.split('.').pop()?.toLowerCase();
              switch (extension) {
                case 'png':
                  contentType = 'image/png';
                  break;
                case 'jpg':
                case 'jpeg':
                  contentType = 'image/jpeg';
                  break;
                case 'gif':
                  contentType = 'image/gif';
                  break;
                case 'webp':
                  contentType = 'image/webp';
                  break;
                default:
                  contentType = 'image/jpeg';
              }
            }
            
            const imageUrl = `data:${contentType};base64,${base64Image}`;
            console.log(`Created base64 image URL with content type: ${contentType}, size: ${base64Image.length} chars`);

            content.push({
              type: "image_url",
              image_url: {
                url: imageUrl
              }
            });
            
            console.log(`Successfully added image to content array`);
          } else {
            console.error(`Failed to fetch image from URL: ${downloadUrl}, status: ${response.status}, statusText: ${response.statusText}`);
          }
        } else {
          console.error(`Failed to get download URL for image key: ${imageKey}`);
        }
      } catch (error) {
        console.error(`Error processing image with key ${imageKey}:`, error);
        // Continue processing other images even if one fails
      }
    }
  }

  console.log(`Sending to OpenAI with ${content.length} content items`);

  try {
    const result = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert technical writing assistant specializing in PCB (Printed Circuit Board) engineering. Your task is to refine engineering questions to be more accurate, concise, and professionally formulated for PCB industry engineers. Focus on:\n\n1. Using precise PCB terminology and industry standards\n2. Clarifying technical specifications and requirements\n3. Ensuring the question is actionable and specific\n4. Maintaining technical accuracy while improving clarity\n5. Structuring the question in a logical, professional manner\n6. If images are provided, analyze them and incorporate relevant visual information into the refined question\n\nReturn only the refined engineering question without any additional commentary."
        },
        {
          role: "user",
          content: content
        }
      ],
      temperature: 0.1,
      max_tokens: 1000
    });
    
    const refinedText = result.choices[0]?.message?.content || args.text;
    console.log(`OpenAI request successful, refined text length: ${refinedText.length}`);
    return [refinedText];
  } catch (error) {
    console.error('OpenAI API error:', error);
    
    // If there are images, try again without them as a fallback
    if (args.imageKeys && args.imageKeys.length > 0) {
      console.log('Retrying without images as fallback...');
      try {
        const fallbackResult = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "You are an expert technical writing assistant specializing in PCB (Printed Circuit Board) engineering. Your task is to refine engineering questions to be more accurate, concise, and professionally formulated for PCB industry engineers. Focus on:\n\n1. Using precise PCB terminology and industry standards\n2. Clarifying technical specifications and requirements\n3. Ensuring the question is actionable and specific\n4. Maintaining technical accuracy while improving clarity\n5. Structuring the question in a logical, professional manner\n\nReturn only the refined engineering question without any additional commentary."
            },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: args.text
                }
              ]
            }
          ],
          temperature: 0.1,
          max_tokens: 1000
        });
        
        const refinedText = fallbackResult.choices[0]?.message?.content || args.text;
        console.log(`Fallback request successful, refined text length: ${refinedText.length}`);
        return [refinedText];
      } catch (fallbackError) {
        console.error('Fallback OpenAI request also failed:', fallbackError);
        throw fallbackError;
      }
    }
    
    throw error;
  }
};

export const getSimilarQuestions = async (args: { questionId: string; text: string, customerName: string }, context: any) => {
  // First, get the embedding for the input text
  const response = await fetch(`${process.env.FASTAPI_URL}/embeddings/embed`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: args.text }),
  });
  const result = await response.json();
  const embedding = result.embedding;
  const specificationCustomer = getSpecificationCustomer(args.customerName);

  // First, use raw SQL to get similar question IDs with similarity scores
  const similarQuestionData = (await prisma.$queryRaw`
    SELECT 
      id,
      (1 - ("descriptionEmbedding" <=> ${embedding}::vector)) as similarity_score
    FROM "Question"
    WHERE "descriptionEmbedding" IS NOT NULL
      ${args.questionId ? Prisma.sql`AND id != ${args.questionId}` : Prisma.empty}
    ORDER BY "descriptionEmbedding" <=> ${embedding}::vector
    LIMIT 20
  `) as any[];

  // Extract question IDs and create similarity score map
  const questionIds = similarQuestionData.map(q => q.id);
  const scoreMap = new Map(similarQuestionData.map(q => [q.id, q.similarity_score]));

  // Fetch full question data with relations using Prisma
  const similarQuestions = questionIds.length > 0 ? await prisma.question.findMany({
    where: {
      id: {
        in: questionIds
      }
    },
    include: {
      EQ: {
        select: {
          id: true,
          customerName: true,
          engineerName: true,
          customerPN: true,
          factoryPN: true,
          stgPN: true,
          baseMaterial: true,
          solderMask: true,
          viaPluggingType: true,
          panelSize: true,
          status: true,
          fileName: true,
          createdAt: true
        }
      },
      descriptionImages: {
        select: {
          id: true,
          name: true,
          type: true,
          key: true,
          uploadUrl: true
        }
      },
      suggestionImages: {
        select: {
          id: true,
          name: true,
          type: true,
          key: true,
          uploadUrl: true
        }
      },
      customerResponseImages: {
        select: {
          id: true,
          name: true,
          type: true,
          key: true,
          uploadUrl: true
        }
      }
    }
  }) : [];

  // Add similarity scores and sort
  const questionsWithScores = similarQuestions.map(question => ({
    ...question,
    similarity_score: scoreMap.get(question.id) || 0
  })).sort((a, b) => b.similarity_score - a.similarity_score);

  // Use pgvector similarity search to find similar customer specifications
  const similarSpecifications = (await prisma.$queryRaw`
    SELECT 
      cs.id,
      cs."customerName",
      cs."fileName",
      cs."chunkIndex",
      cs.content,
      cs."pageNumber",
      cs."createdAt",
      f.key as "fileKey",
      f.name as "originalFileName",
      f.type as "fileType",
      (1 - (cs.embedding <=> ${embedding}::vector)) as similarity_score
    FROM "CustomerSpecifications" cs
    LEFT JOIN "File" f ON cs."fileId" = f.id
    WHERE cs.embedding IS NOT NULL AND cs."customerName" = ${specificationCustomer}
    ORDER BY cs.embedding <=> ${embedding}::vector
    LIMIT 20
  `) as any[];

  return {
    questions: questionsWithScores,
    specifications: similarSpecifications
  };
};