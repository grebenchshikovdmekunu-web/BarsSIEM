import { GlassCard } from "@/shared/components/ui/GlassCard";
import { SeverityBadge } from "@/shared/components/ui/SeverityBadge";

export const ThreatFeedSidebar = () => {
  return (
    <GlassCard className="absolute top-6 left-6 w-[320px] bottom-6 flex flex-col z-10 p-0 overflow-hidden bg-bg-deep/80 border-border-glass">
      <div className="p-4 border-b border-border-glass flex items-center gap-3 bg-bg-surface/50">
        <span className="w-2.5 h-2.5 rounded-full bg-accent-red animate-pulse shadow-[0_0_8px_var(--accent-red)]" />
        <h3 className="font-orbitron font-bold text-text-primary tracking-wide">
          Live Threat Feed
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
        {Array.from({ length: 15 }).map((_, i) => {
          const isCritical = Math.random() > 0.6;
          return (
            <div
              key={i}
              className="p-3 border-b border-border-glass hover:bg-bg-surface/50 cursor-pointer transition-colors group"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-text-primary font-mono text-xs">
                  {Math.floor(Math.random() * 255)}.
                  {Math.floor(Math.random() * 255)}.x.x
                </span>
                <SeverityBadge severity={isCritical ? "CRITICAL" : "HIGH"} />
              </div>
              <div className="text-text-secondary text-xs flex justify-between">
                <span>Target: Smart City Core</span>
                <span className="opacity-0 group-hover:opacity-100 text-accent-blue transition-opacity">
                  View →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};
