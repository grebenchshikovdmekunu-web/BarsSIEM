import { Severity, severityColors } from "@/utils/severityColors";
import { cn } from "@/utils/cn";

export const SeverityBadge = ({
  severity,
  className,
}: {
  severity: Severity;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "px-2 py-0.5 text-[10px] font-bold uppercase rounded border",
        severityColors[severity],
        className,
      )}
    >
      {severity}
    </span>
  );
};
