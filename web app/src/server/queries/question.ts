import { HttpError } from "wasp/server";

// New dedicated question functions for Question models - optimized for large datasets
export const getQuestions = async (args: any, context: any) => {
    if (!context.user) {
      throw new HttpError(401);
    }
  
    const { where = {}, orderBy = { EQ: { createdAt: 'desc' } }, skip = 0, take = 10 } = args;
    const { entities, user } = context;
  
    // Only admin users can access questions (since there's no userId field in EQ)
    if (!user.isAdmin) {
      throw new HttpError(403, 'Not authorized to access questions');
    }
  
    // Run count questions in parallel for better performance
    const [
      totalCount,
      totalThisMonthCount,
      questions
    ] = await Promise.all([
      // Get total count for pagination
      entities.Question.count({
        where,
      }),
      
      // Count questions from this month
      (() => {
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        return entities.Question.count({
          where: { 
            ...where, 
            EQ: { 
              ...where.EQ,
              createdAt: { gte: oneMonthAgo }
            }
          },
        });
      })(),
      
      // Get the questions with related data (only fetch what we need for the current page)
      entities.Question.findMany({
        where,
        include: {
          EQ: {
            select: {
              id: true,
              createdAt: true,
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
              stgSignatureDate: true,
              stgSignatures: true,
              customerSignatureDate: true,
              customerSignatures: true,
              fileName: true,
            },
          },
          descriptionImages: {
            select: {
              id: true,
              name: true,
              type: true,
              key: true,
            },
          },
          suggestionImages: {
            select: {
              id: true,
              name: true,
              type: true,
              key: true,
            },
          },
          customerResponseImages: {
            select: {
              id: true,
              name: true,
              type: true,
              key: true,
            },
          },
        },
        orderBy,
        skip,
        take,
      })
    ]);
  
    const currentPage = Math.floor(skip / take) + 1;
    const totalPages = Math.ceil(totalCount / take);
  
    return {
      success: true,
      message: "Questions fetched successfully",
      data: questions,
      totalThisMonthCount,
      totalCount,
      page: currentPage,
      totalPages,
      hasNext: currentPage < totalPages,
      hasPrev: currentPage > 1,
    };
  };
  
  export const getQuestionFilters = async (args: any, context: any) => {
    if (!context.user) {
      throw new HttpError(401);
    }
  
    const { entities, user } = context;
  
    // Only admin users can access question filters (since there's no userId field in EQ)
    if (!user.isAdmin) {
      throw new HttpError(403, 'Not authorized to access question filters');
    }
  
    // Get unique customer names from approvals (via questions)
    const customerNames = await entities.EQ.findMany({
      select: { customerName: true },
      distinct: ['customerName'],
    });
  
    // Get unique factory engineers from approvals (via questions)
    const factoryEngineers = await entities.EQ.findMany({
      select: { engineerName: true },
      distinct: ['engineerName'],
    });
  
    // Get unique statuses from EQs
    const eqStatuses = await entities.EQ.findMany({
      select: { status: true },
      distinct: ['status'],
    });
  
    const customers = customerNames
      .map((item: any) => item.customerName)
      .filter((customer: string) => customer && customer.trim() !== '');
  
    const engineers = factoryEngineers
      .map((item: any) => item.engineerName)
      .filter((engineer: string) => engineer && engineer.trim() !== '');
  
    const statuses = eqStatuses
      .map((item: any) => item.status)
      .filter((status: string) => status && status.trim() !== '');
  
    return {
      success: true,
      message: "Question filter options fetched successfully",
      data: {
        statuses,
        customers,
        engineers,
      },
    };
  };