import { HttpError } from "wasp/server";

type CreateQuestionArgs = {
  EQId: string;
  no: string;
  description?: string;
  suggestion?: string;
  customerResponse?: string;
  descriptionImageIds?: string[];
  suggestionImageIds?: string[];
  customerResponseImageIds?: string[];
};


type DeleteQuestionArgs = {
  id: string;
};

type UpdateQuestionArgs = {
  id: string;
  description?: string;
  suggestion?: string;
  customerResponse?: string;
  descriptionImageIds?: string[];
  suggestionImageIds?: string[];
  customerResponseImageIds?: string[];
};

export const createQuestion = async (args: CreateQuestionArgs, context: any) => {
  if (!context.user) {
    throw new HttpError(401, 'User not authenticated');
  }

  const { entities } = context;
  const { descriptionImageIds, suggestionImageIds, customerResponseImageIds, ...questionData } = args;

  try {
    // Check if approval exists
    const approval = await entities.EQ.findUnique({
      where: { id: args.EQId },
    });

    if (!approval) {
      throw new HttpError(404, 'Customer engineering approval not found');
    }

    // Only admin users can add questions (since there's no userId field in EQ)
    if (!context.user.isAdmin) {
      throw new HttpError(403, 'Not authorized to add questions to this approval');
    }

    const question = await entities.Question.create({
      data: {
        ...questionData,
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
      include: {
        descriptionImages: true,
        suggestionImages: true,
        customerResponseImages: true,
      },
    });

    return {
      success: true,
      message: 'Question created successfully',
      data: question,
    };
  } catch (error) {
    console.error('Error creating question:', error);
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(500, 'Failed to create question');
  }
};

export const updateQuestion = async (
  args: UpdateQuestionArgs,
  context: any
) => {
  if (!context.user) {
    throw new HttpError(401, "User not authenticated");
  }

  const { entities } = context;
  const {
    id,
    descriptionImageIds,
    suggestionImageIds,
    customerResponseImageIds,
    ...updateData
  } = args;

  try {
    // Check if question exists
    const question = await entities.Question.findUnique({
      where: { id },
      include: {
        EQ: true,
      },
    });

    if (!question) {
      throw new HttpError(404, "Question not found");
    }

    // Only admin users can update questions (since there's no userId field in EQ)
    if (!context.user.isAdmin) {
      throw new HttpError(403, "Not authorized to update this question");
    }

    // Prepare update data with image connections
    const updatePayload: any = { ...updateData };

    // Handle image connections if provided
    if (descriptionImageIds !== undefined) {
      updatePayload.descriptionImages = {
        set: descriptionImageIds.map((id: string) => ({ id })),
      };
    }
    if (suggestionImageIds !== undefined) {
      updatePayload.suggestionImages = {
        set: suggestionImageIds.map((id: string) => ({ id })),
      };
    }
    if (customerResponseImageIds !== undefined) {
      updatePayload.customerResponseImages = {
        set: customerResponseImageIds.map((id: string) => ({ id })),
      };
    }

    const updatedQuestion = await entities.Question.update({
      where: { id },
      data: updatePayload,
      include: {
        descriptionImages: true,
        suggestionImages: true,
        customerResponseImages: true,
      },
    });

    return {
      success: true,
      message: "Question updated successfully",
      data: updatedQuestion,
    };
  } catch (error) {
    console.error("Error updating question:", error);
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(500, "Failed to update question");
  }
};

export const deleteQuestion = async (
  args: DeleteQuestionArgs,
  context: any
) => {
  if (!context.user) {
    throw new HttpError(401, "User not authenticated");
  }

  const { entities } = context;
  const { id } = args;

  try {
    // Check if question exists
    const question = await entities.Question.findUnique({
      where: { id },
      include: {
        EQ: true,
      },
    });

    if (!question) {
      throw new HttpError(404, "Question not found");
    }

    // Only admin users can delete questions (since there's no userId field in EQ)
    if (!context.user.isAdmin) {
      throw new HttpError(403, "Not authorized to delete this question");
    }

    // Delete the question
    await entities.Question.delete({
      where: { id },
    });

    return {
      success: true,
      message: `Question "${question.no}" deleted successfully`,
      data: { id, deletedQuestion: { id: question.id, no: question.no } },
    };
  } catch (error) {
    console.error("Error deleting question:", error);
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(500, "Failed to delete question");
  }
};
