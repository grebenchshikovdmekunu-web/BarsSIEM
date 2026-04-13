import { Server, Activity, AlertOctagon } from "lucide-react";
import { GlassCard } from "@/shared/components/ui/GlassCard";

export interface Asset {
  id: string;
  name: string;
  ip: string;
  os: "Linux" | "Windows" | "macOS";
  status: "Online" | "Offline" | "Under Attack";
  agentVersion: string;
  lastSeen: string;
}

interface Props {
  asset: Asset;
  onClick: () => void;
}

export const AssetCard = ({ asset, onClick }: Props) => {
  const isAttack = asset.status === "Under Attack";
  const isOnline = asset.status === "Online";

  return (
    <GlassCard
      onClick={onClick}
      pulsingBorder={isAttack}
      className="cursor-pointer hover:border-accent-blue transition-colors relative overflow-hidden group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <span
            className={`w-3 h-3 rounded-full ${
              isAttack
                ? "bg-accent-red animate-pulse shadow-[0_0_10px_var(--accent-red)]"
                : isOnline
                  ? "bg-accent-green shadow-[0_0_10px_var(--accent-green)]"
                  : "bg-text-secondary"
            }`}
          />
          <span
            className={`text-xs font-bold uppercase ${
              isAttack
                ? "text-accent-red"
                : isOnline
                  ? "text-accent-green"
                  : "text-text-secondary"
            }`}
          >
            {asset.status}
          </span>
        </div>
        <Server
          className={`w-5 h-5 ${isAttack ? "text-accent-red" : "text-text-secondary"}`}
        />
      </div>

      <h3 className="text-lg font-bold text-text-primary mb-1 truncate">
        {asset.name}
      </h3>
      <p className="text-accent-cyan font-mono text-sm mb-4">{asset.ip}</p>

      <div className="grid grid-cols-2 gap-2 text-xs border-t border-border-glass pt-3">
        <div className="flex flex-col">
          <span className="text-text-secondary uppercase">OS</span>
          <span className="text-text-primary">{asset.os}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-secondary uppercase">Agent Version</span>
          <span className="text-text-primary font-mono">
            v{asset.agentVersion}
          </span>
        </div>
        <div className="flex flex-col col-span-2 mt-1">
          <span className="text-text-secondary uppercase">Last Seen</span>
          <span className="text-text-primary">{asset.lastSeen}</span>
        </div>
      </div>

      {/* Hover action overlay */}
      <div className="absolute inset-0 bg-bg-surface/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
        <button className="p-2 bg-bg-deep rounded-full text-accent-blue hover:text-white border border-accent-blue transition-colors">
          <Activity className="w-5 h-5" />
        </button>
        <button className="p-2 bg-bg-deep rounded-full text-accent-red hover:text-white border border-accent-red transition-colors">
          <AlertOctagon className="w-5 h-5" />
        </button>
      </div>
    </GlassCard>
  );
};
