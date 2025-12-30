import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type StatusVariant = "default" | "success" | "warning" | "danger" | "info";

interface StatusBadgeProps {
  status: string;
  variant?: StatusVariant;
  className?: string;
}

const statusVariants: Record<string, StatusVariant> = {
  // Risk Status
  OPEN: "warning",
  IN_PROGRESS: "info",
  COMPLETED: "success",
  AWAITING_APPROVAL: "warning",
  ASSESSMENT_PENDING: "default",

  // Risk Rating
  LOW: "success",
  MEDIUM: "warning",
  HIGH: "danger",
  VERY_HIGH: "danger",
  CATASTROPHIC: "danger",

  // Assessment Status
  PENDING: "default",
  APPROVED: "success",
  REJECTED: "danger",

  // Control Status
  NOT_IMPLEMENTED: "danger",
  PARTIALLY_IMPLEMENTED: "warning",
  FULLY_IMPLEMENTED: "success",
  NOT_APPLICABLE: "default",

  // Audit Status
  PLANNED: "default",
  CANCELLED: "danger",

  // Finding Status
  RESOLVED: "success",
  CLOSED: "success",

  // Finding Severity
  CRITICAL: "danger",

  // Exception Status
  EXPIRED: "danger",

  // Generic
  ACTIVE: "success",
  INACTIVE: "default",
};

const variantStyles: Record<StatusVariant, string> = {
  default: "bg-muted text-muted-foreground hover:bg-muted/80",
  success: "bg-green-100 text-green-700 hover:bg-green-100/80 dark:bg-green-900/30 dark:text-green-400",
  warning: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100/80 dark:bg-yellow-900/30 dark:text-yellow-400",
  danger: "bg-red-100 text-red-700 hover:bg-red-100/80 dark:bg-red-900/30 dark:text-red-400",
  info: "bg-blue-100 text-blue-700 hover:bg-blue-100/80 dark:bg-blue-900/30 dark:text-blue-400",
};

export function StatusBadge({ status, variant, className }: StatusBadgeProps) {
  const statusKey = status.toUpperCase().replace(/\s+/g, "_");
  const computedVariant = variant || statusVariants[statusKey] || "default";

  const displayStatus = status
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium border-0",
        variantStyles[computedVariant],
        className
      )}
    >
      {displayStatus}
    </Badge>
  );
}
