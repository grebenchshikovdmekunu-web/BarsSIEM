import { LucideIcon } from "lucide-react";
import { GlassCard } from "@/shared/components/ui/GlassCard";
import { CounterAnimation } from "@/shared/components/ui/CounterAnimation";

interface KpiCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: "blue" | "red" | "green" | "orange";
  subtext?: string;
  isLive?: boolean;
}

const colorMap = {
  blue: "text-accent-blue",
  red: "text-accent-red",
  green: "text-accent-green",
  orange: "text-accent-orange",
};

export const KpiCard = ({
  title,
  value,
  icon: Icon,
  color,
  subtext,
  isLive,
}: KpiCardProps) => {
  return (
    <GlassCard pulsingBorder={color === "red" && value > 0}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          {isLive && (
            <span
              className={`w-2 h-2 rounded-full animate-pulse bg-current ${colorMap[color]}`}
            />
          )}
          <h3 className="text-text-secondary text-sm font-medium">{title}</h3>
        </div>
        <div
          className={`p-2 rounded-lg bg-bg-surface border border-border-glass ${colorMap[color]}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-3xl font-orbitron font-bold text-text-primary tracking-wider">
          <CounterAnimation value={value} />
        </span>
        {subtext && (
          <span className="text-xs text-text-secondary mt-1 mt-auto">
            {subtext}
          </span>
        )}
      </div>
    </GlassCard>
  );
};
