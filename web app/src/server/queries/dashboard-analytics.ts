import { HttpError } from "wasp/server";

export const getDashboardAnalytics = async (args: any, context: any) => {
  if (!context.user) {
    throw new HttpError(401);
  }

  const { entities, user } = context;
  
  // Only admin users can access dashboard analytics (since there's no userId field in EQ)
  if (!user.isAdmin) {
    throw new HttpError(403, 'Not authorized to access dashboard analytics');
  }

  // Get current date ranges
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const startOfWeek = new Date(
    new Date().setDate(new Date().getDate() - new Date().getDay())
  );

  // Total counts
  const totalApprovals = await entities.EQ.count();

  const totalQuestions = await entities.Question.count();

  // Status distribution from EQ status
  const eqStatuses = await entities.EQ.groupBy({
    by: ["status"],
    _count: {
      status: true,
    },
  });

  // Approvals this month (based on stgSignatureDate)
  const thisMonthApprovals = await entities.EQ.count({
    where: {
      stgSignatureDate: { gte: startOfMonth },
    },
  });

  // Approvals last month (based on stgSignatureDate for comparison)
  const lastMonthApprovals = await entities.EQ.count({
    where: {
      stgSignatureDate: {
        gte: startOfLastMonth,
        lte: endOfLastMonth,
      },
    },
  });

  // Questions this month (based on EQ.createdAt - new questions)
  const thisMonthQuestions = await entities.Question.count({
    where: {
      EQ: {
        createdAt: { gte: startOfMonth },
      },
    },
  });

  // Questions last month (based on EQ.createdAt for comparison)
  const lastMonthQuestions = await entities.Question.count({
    where: {
      EQ: {
        createdAt: {
          gte: startOfLastMonth,
          lte: endOfLastMonth,
        },
      },
    },
  });

  // Recent question activity (last 7 days, based on EQ.createdAt)
  const recentActivity = await entities.Question.count({
    where: {
      EQ: {
        createdAt: { gte: startOfWeek },
      },
    },
  });

  // Average resolution time for closed EQs
  const closedEQs = await entities.EQ.findMany({
    where: {
      status: "Closed",
      stgSignatureDate: { not: null },
    },
    select: {
      createdAt: true,
      stgSignatureDate: true,
    },
  });

  let avgResolutionTime = 0;
  if (closedEQs.length > 0) {
    const totalResolutionTime = closedEQs.reduce(
      (sum: number, eq: any) => {
        if (eq.createdAt && eq.stgSignatureDate) {
          const resolutionTime =
            new Date(eq.stgSignatureDate).getTime() - new Date(eq.createdAt).getTime();
          return sum + resolutionTime;
        }
        return sum;
      },
      0
    );
    const validCalculations = closedEQs.filter(
      (eq: any) => eq.createdAt && eq.stgSignatureDate
    ).length;

    if (validCalculations > 0) {
      avgResolutionTime = Math.round(
        totalResolutionTime / validCalculations / (1000 * 60 * 60 * 24)
      );
    }
  }

  // Top customers by EQ count
  const topCustomers = await entities.EQ.groupBy({
    by: ["customerName"],
    _count: {
      customerName: true,
    },
    orderBy: {
      _count: {
        customerName: "desc",
      },
    },
    take: 5,
  });

  // Calculate percentage changes
  const approvalGrowth =
    lastMonthApprovals === 0
      ? thisMonthApprovals > 0
        ? 100
        : 0
      : Math.round(
          ((thisMonthApprovals - lastMonthApprovals) / lastMonthApprovals) * 100
        );

  const questionGrowth =
    lastMonthQuestions === 0
      ? thisMonthQuestions > 0
        ? 100
        : 0
      : Math.round(
          ((thisMonthQuestions - lastMonthQuestions) / lastMonthQuestions) * 100
        );

  // Calculate unresolved EQs by date ranges
  // Unresolved EQs are those with status "Pending" or "Reviewing"
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  // Over 7 days (created more than 7 days ago)
  const over7Days = await entities.EQ.count({
    where: {
      createdAt: { lt: sevenDaysAgo },
      status: { in: ["Pending", "Reviewing"] },
    },
  });

  // 2 to 7 days (created between 2 and 7 days ago)
  const between2And7Days = await entities.EQ.count({
    where: {
      createdAt: { 
        gte: sevenDaysAgo,
        lt: twoDaysAgo,
      },
      status: { in: ["Pending", "Reviewing"] },
    },
  });

  // Under 2 days (created within last 2 days)
  const under2Days = await entities.EQ.count({
    where: {
      createdAt: { gte: twoDaysAgo },
      status: { in: ["Pending", "Reviewing"] },
    },
  });

  // Return a flat structure compatible with SuperJSON
  return {
    success: true,
    data: {
      totalApprovals,
      totalQuestions,
      thisMonthApprovals,
      thisMonthQuestions,
      approvalGrowth,
      questionGrowth,
      recentActivity,
      avgResolutionTime,
      statusDistribution: eqStatuses.map((status: any) => ({
        status: status.status || "Unknown",
        count: status._count.status,
      })),
      topCustomers: topCustomers.map((customer: any) => ({
        name: customer.customerName,
        count: customer._count.customerName,
      })),
      unresolvedEQs: {
        over7Days,
        between2And7Days,
        under2Days,
      },
    },
  };
};