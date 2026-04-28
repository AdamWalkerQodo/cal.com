import type { BadgeProps } from "./Badge";
import { Badge } from "./Badge";

type BookingStatus = "CANCELLED" | "ACCEPTED" | "REJECTED" | "PENDING" | "AWAITING_HOST";

const STATUS_TO_VARIANT: Record<BookingStatus, BadgeProps["variant"]> = {
  ACCEPTED: "success",
  PENDING: "warning",
  AWAITING_HOST: "orange",
  REJECTED: "red",
  CANCELLED: "gray",
};

type BookingStatusBadgeProps = {
  status: BookingStatus;
  className?: string;
};

export const BookingStatusBadge = function BookingStatusBadge({
  status,
  className,
}: BookingStatusBadgeProps) {
  const variant = STATUS_TO_VARIANT[status] ?? "gray";
  const label = status.replace(/_/g, " ");
  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  );
};
