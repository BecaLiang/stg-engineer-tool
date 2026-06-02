import { HttpError } from 'wasp/server';

export const getEQs = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const { where = {}, orderBy = { createdAt: 'desc' }, skip = 0, take = 10 } = args;
  const { entities, user } = context;

  // Only admin users can access EQs (since there's no userId field)
  if (!user.isAdmin) {
    throw new HttpError(403, 'Not authorized to access EQs');
  }

  // Get total count for pagination
  const totalCount = await entities.EQ.count({
    where,
  });

  // Count approvals by status
  const approvalsWithStatus = await entities.EQ.findMany({
    where,
    select: { status: true }
  });

  const totalPendingCount = approvalsWithStatus.filter((approval: any) => 
    approval.status === 'Pending'
  ).length;

  const totalReviewingCount = approvalsWithStatus.filter((approval: any) => 
    approval.status === 'Reviewing'
  ).length;

  const totalClosedCount = approvalsWithStatus.filter((approval: any) => 
    approval.status === 'Closed'
  ).length;

  // Count approvals from this month
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  
  const totalThisMonthCount = await entities.EQ.count({
    where: { 
      ...where, 
      createdAt: { gte: oneMonthAgo }
    },
  });

  // Get the approvals with related data
  const EQs = await entities.EQ.findMany({
    where,
    include: {
      originalFile: {
        select: {
          id: true,
          name: true,
          type: true,
          key: true,
        },
      },
      questions: {
        include: {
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
        orderBy: { no: 'asc' }
      },
    },
    orderBy,
    skip,
    take,
  });

  const currentPage = Math.floor(skip / take) + 1;
  const totalPages = Math.ceil(totalCount / take);

  return {
    success: true,
    message: "Customer engineering approvals fetched successfully",
    data: EQs,
    totalPendingCount,
    totalReviewingCount,
    totalClosedCount,
    totalThisMonthCount,
    totalCount,
    page: currentPage,
    totalPages,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
  };
};

export const getEQFilters = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const { entities, user } = context;

  // Only admin users can access EQ filters (since there's no userId field)
  if (!user.isAdmin) {
    throw new HttpError(403, 'Not authorized to access EQ filters');
  }

  // Get unique statuses from EQs
  const eqsWithStatus = await entities.EQ.findMany({
    select: { status: true },
    distinct: ['status'],
  });

  // Get unique customer names from approvals
  const customerNames = await entities.EQ.findMany({
    select: { customerName: true },
    distinct: ['customerName'],
  });

  // Get unique factory engineers from approvals
  const factoryEngineers = await entities.EQ.findMany({
    select: { engineerName: true },
    distinct: ['engineerName'],
  });

  const statuses = eqsWithStatus
    .map((item: any) => item.status)
    .filter((status: any): status is string => typeof status === 'string' && status.trim() !== '') as string[];

  const customers = customerNames
    .map((item: any) => item.customerName)
    .filter((customer: string) => customer && customer.trim() !== '');

  const engineers = factoryEngineers
    .map((item: any) => item.engineerName)
    .filter((engineer: string) => engineer && engineer.trim() !== '');

  return {
    success: true,
    message: "Filter options fetched successfully",
    data: {
      statuses,
      customers,
      engineers,
    },
  };
};