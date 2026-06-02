import { HttpError } from 'wasp/server';
import { deleteFileFromS3 } from './s3Utils';

type CreateApprovalArgs = {
  // Metadata
  customerName: string;
  engineerName?: string;
  customerPN: string[];
  factoryPN: string[];
  stgPN: string[];
  baseMaterial?: string;
  solderMask?: string;
  
  // Additional form fields
  viaPluggingType?: string;
  panelSize?: string;
  status?: 'Pending' | 'Reviewing' | 'Closed';
  
  // Signature info
  stgSignatureDate?: Date;
  stgSignatures?: string[];
  customerSignatureDate?: Date;
  customerSignatures?: string[];
  
  // File tracking
  fileName: string;
  originalFileId?: string;
  
  // Questions data
  questions: {
    no: string;
    description?: string;
    suggestion?: string;
    customerResponse?: string;
    descriptionImageIds?: string[];
    suggestionImageIds?: string[];
    customerResponseImageIds?: string[];
  }[];
};

type UpdateApprovalArgs = {
  id: string;
  // Same fields as create but optional
  customerName?: string;
  engineerName?: string;
  customerPN?: string[];
  factoryPN?: string[];
  stgPN?: string[];
  baseMaterial?: string;
  solderMask?: string;
  viaPluggingType?: string;
  panelSize?: string;
  status?: 'Pending' | 'Reviewing' | 'Closed';
  stgSignatureDate?: Date;
  stgSignatures?: string[];
  customerSignatureDate?: Date;
  customerSignatures?: string[];
  fileName?: string;
  originalFileId?: string;
};

type DeleteApprovalArgs = {
  id: string;
};

type ExportEQArgs = {
  eqIds?: string[]; // If provided, export only these EQs. If not provided, export all.
};

export const createEQ = async (
  args: CreateApprovalArgs,
  context: any
) => {
  if (!context.user) {
    throw new HttpError(401, 'User not authenticated');
  }

  const { entities } = context;
  const { questions, originalFileId, ...approvalData } = args;

  try {
    // Create the approval first
    const approval = await entities.EQ.create({
      data: {
        ...approvalData,
        ...(originalFileId && {
          originalFile: {
            connect: { id: originalFileId }
          }
        }),
      },
    });

    // Create all questions for this approval
    if (questions && questions.length > 0) {
      for (const questionData of questions) {
        const { descriptionImageIds, suggestionImageIds, customerResponseImageIds, ...questionFields } = questionData;
        
        await entities.Question.create({
          data: {
            ...questionFields,
            EQId: approval.id,
            // Connect images if provided
            ...(descriptionImageIds && descriptionImageIds.length > 0 && {
              descriptionImages: {
                connect: descriptionImageIds.map((id: string) => ({ id }))
              }
            }),
            ...(suggestionImageIds && suggestionImageIds.length > 0 && {
              suggestionImages: {
                connect: suggestionImageIds.map((id: string) => ({ id }))
              }
            }),
            ...(customerResponseImageIds && customerResponseImageIds.length > 0 && {
              customerResponseImages: {
                connect: customerResponseImageIds.map((id: string) => ({ id }))
              }
            }),
          },
        });
      }
    }

    // Return the created approval with questions
    const createdApproval = await entities.EQ.findUnique({
      where: { id: approval.id },
      include: {
        questions: {
          include: {
            descriptionImages: true,
            suggestionImages: true,
            customerResponseImages: true,
          },
          orderBy: { no: 'asc' }
        },
        originalFile: true,
      },
    });

    return {
      success: true,
      message: 'Customer engineering approval created successfully',
      data: createdApproval,
    };
  } catch (error) {
    console.error('Error creating customer engineering approval:', error);
    throw new HttpError(500, 'Failed to create customer engineering approval');
  }
};

export const updateEQ = async (
  args: UpdateApprovalArgs,
  context: any
) => {
  if (!context.user) {
    throw new HttpError(401, 'User not authenticated');
  }

  const { entities } = context;
  const { id, originalFileId, ...updateData } = args;

  try {
    // Check if approval exists
    const existingApproval = await entities.EQ.findUnique({
      where: { id },
    });

    if (!existingApproval) {
      throw new HttpError(404, 'Customer engineering approval not found');
    }

    // Only admin users can update approvals (since there's no userId field)
    if (!context.user.isAdmin) {
      throw new HttpError(403, 'Not authorized to update this approval');
    }

    // Prepare update data
    const updatePayload: any = { ...updateData };
    
    if (originalFileId !== undefined) {
      if (originalFileId) {
        updatePayload.originalFile = { connect: { id: originalFileId } };
      } else {
        updatePayload.originalFile = { disconnect: true };
      }
    }

    // Update the approval
    const updatedApproval = await entities.EQ.update({
      where: { id },
      data: updatePayload,
      include: {
        questions: {
          include: {
            descriptionImages: true,
            suggestionImages: true,
            customerResponseImages: true,
          },
          orderBy: { no: 'asc' }
        },
        originalFile: true,
      },
    });

    return {
      success: true,
      message: 'Customer engineering approval updated successfully',
      data: updatedApproval,
    };
  } catch (error) {
    console.error('Error updating customer engineering approval:', error);
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(500, 'Failed to update customer engineering approval');
  }
};

export const deleteEQ = async (
  args: DeleteApprovalArgs,
  context: any
) => {
  if (!context.user) {
    throw new HttpError(401, 'User not authenticated');
  }

  const { entities } = context;
  const { id } = args;

  try {
    // Check if approval exists and fetch all related data including files
    const existingApproval = await entities.EQ.findUnique({
      where: { id },
      include: {
        originalFile: true,
        questions: {
          include: {
            descriptionImages: true,
            suggestionImages: true,
            customerResponseImages: true,
          }
        }
      }
    });

    if (!existingApproval) {
      throw new HttpError(404, 'Customer engineering approval not found');
    }

    // Only admin users can delete approvals (since there's no userId field)
    if (!context.user.isAdmin) {
      throw new HttpError(403, 'Not authorized to delete this approval');
    }

    // Collect all file keys that need to be deleted from S3
    const fileKeysToDelete: string[] = [];
    const fileIdsToDelete: string[] = [];

    // Add original file if it exists
    if (existingApproval.originalFile) {
      fileKeysToDelete.push(existingApproval.originalFile.key);
      fileIdsToDelete.push(existingApproval.originalFile.id);
    }

    // Add all question image files
    existingApproval.questions.forEach((question: any) => {
      // Description images
      question.descriptionImages.forEach((file: any) => {
        fileKeysToDelete.push(file.key);
        fileIdsToDelete.push(file.id);
      });
      
      // Suggestion images
      question.suggestionImages.forEach((file: any) => {
        fileKeysToDelete.push(file.key);
        fileIdsToDelete.push(file.id);
      });
      
      // Customer response images
      question.customerResponseImages.forEach((file: any) => {
        fileKeysToDelete.push(file.key);
        fileIdsToDelete.push(file.id);
      });
    });

    // Delete files from S3 first
    const deletePromises = fileKeysToDelete.map(async (key) => {
      try {
        await deleteFileFromS3({ key });
      } catch (error) {
        console.error(`Failed to delete file from S3: ${key}`, error);
        // Continue with deletion even if S3 deletion fails
      }
    });

    await Promise.allSettled(deletePromises);

    // Delete the EQ record (this will cascade delete questions due to schema)
    await entities.EQ.delete({
      where: { id },
    });

    // Delete orphaned file records from database
    if (fileIdsToDelete.length > 0) {
      await entities.File.deleteMany({
        where: {
          id: { in: fileIdsToDelete }
        }
      });
    }

    return {
      success: true,
      message: `Customer engineering approval "${existingApproval.customerName}" and all related files deleted successfully`,
      data: { 
        id, 
        deletedApproval: {
          customerName: existingApproval.customerName,
          fileName: existingApproval.fileName
        },
        deletedFilesCount: fileKeysToDelete.length
      },
    };
  } catch (error) {
    console.error('Error deleting customer engineering approval:', error);
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(500, 'Failed to delete customer engineering approval');
  }
};

export const exportEQ = async (
  args: ExportEQArgs,
  context: any
) => {
  if (!context.user) {
    throw new HttpError(401, 'User not authenticated');
  }

  const { entities } = context;
  const { eqIds } = args;

  try {
    // Build where clause based on whether specific EQs are requested
    const whereClause = eqIds && eqIds.length > 0 
      ? { id: { in: eqIds } }
      : {};

    // Fetch EQs with their original files only
    const eqs = await entities.EQ.findMany({
      where: whereClause,
      include: {
        originalFile: {
          select: {
            id: true,
            name: true,
            type: true,
            key: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Import S3 utility function
    const { getDownloadFileSignedURLFromS3 } = await import('./s3Utils');

    // Generate download URLs for original files only
    const exportData = await Promise.all(
      eqs.map(async (eq: any) => {
        let originalFileDownloadUrl = null;
        
        if (eq.originalFile && eq.originalFile.key) {
          try {
            originalFileDownloadUrl = await getDownloadFileSignedURLFromS3({
              key: eq.originalFile.key
            });
          } catch (error) {
            console.error(`Failed to generate download URL for file ${eq.originalFile.key}:`, error);
          }
        }

        return {
          id: eq.id,
          customerName: eq.customerName,
          fileName: eq.fileName,
          createdAt: eq.createdAt,
          originalFile: eq.originalFile ? {
            ...eq.originalFile,
            downloadUrl: originalFileDownloadUrl
          } : null,
        };
      })
    );

    return {
      success: true,
      message: `Successfully exported ${exportData.length} EQ(s)`,
      data: exportData,
    };
  } catch (error) {
    console.error('Error exporting EQs:', error);
    throw new HttpError(500, 'Failed to export EQs');
  }
};