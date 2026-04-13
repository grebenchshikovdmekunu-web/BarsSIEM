import { GlassCard } from "@/shared/components/ui/GlassCard";
import { Plus, ShieldAlert } from "lucide-react";
import { SeverityBadge } from "@/shared/components/ui/SeverityBadge";

export const RuleLibraryPanel = () => {
  const rulesList = [
    "Brute Force Detection",
    "Ransomware Behavior",
    "Lateral Movement (Pass-the-Hash)",
  ];

  return (
    <GlassCard className="h-full flex flex-col p-0">
      <div className="p-4 border-b border-border-glass bg-bg-surface/50 flex justify-between items-center">
        <h3 className="font-orbitron font-bold text-text-primary">
          Rule Library
        </h3>
        <button className="bg-accent-blue/10 text-accent-blue p-1.5 rounded hover:bg-accent-blue/20 transition-colors">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="p-2 space-y-2 overflow-y-auto custom-scrollbar">
        {rulesList.map((rule, i) => (
          <div
            key={i}
            className="p-3 border border-border-glass rounded-lg hover:bg-bg-surface/50 cursor-pointer transition-colors group"
          >
            <div className="flex justify-between items-start mb-2">
              <ShieldAlert className="w-4 h-4 text-text-secondary group-hover:text-accent-blue" />
              <SeverityBadge
                severity={i === 0 ? "HIGH" : i === 1 ? "CRITICAL" : "MEDIUM"}
              />
            </div>
            <p className="text-sm text-text-primary font-medium">{rule}</p>
            <p className="text-xs text-text-secondary mt-1">
              Enabled • Last triggered: 2h ago
            </p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
