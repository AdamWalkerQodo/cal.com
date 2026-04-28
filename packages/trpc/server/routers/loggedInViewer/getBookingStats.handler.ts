import { prisma } from "@calcom/prisma";
import type { TrpcSessionUser } from "@calcom/trpc/server/types";

import type { TGetBookingStatsInputSchema } from "./getBookingStats.schema";

type GetBookingStatsOptions = {
  input: TGetBookingStatsInputSchema;
  ctx: {
    user: NonNullable<TrpcSessionUser>;
  };
};

export const getBookingStats = async ({ ctx, input }: GetBookingStatsOptions) => {
  const where = {
    userId: ctx.user.id,
    ...(input?.startDate || input?.endDate
      ? {
          startTime: {
            ...(input.startDate ? { gte: new Date(input.startDate) } : {}),
            ...(input.endDate ? { lte: new Date(input.endDate) } : {}),
          },
        }
      : {}),
  };

  const grouped = await prisma.booking.groupBy({
    by: ["status"],
    where,
    _count: { status: true },
  });

  const counts = Object.fromEntries(grouped.map((g) => [g.status, g._count.status]));

  return {
    total: grouped.reduce((sum, g) => sum + g._count.status, 0),
    accepted: counts["accepted"] ?? 0,
    pending: counts["pending"] ?? 0,
    cancelled: counts["cancelled"] ?? 0,
    rejected: counts["rejected"] ?? 0,
    awaiting_host: counts["awaiting_host"] ?? 0,
  };
};
