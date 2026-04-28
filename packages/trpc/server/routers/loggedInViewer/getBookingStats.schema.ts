import { z } from "zod";

export const ZGetBookingStatsInputSchema = z
  .object({
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
  })
  .optional();

export type TGetBookingStatsInputSchema = z.infer<typeof ZGetBookingStatsInputSchema>;
