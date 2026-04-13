import { X, Copy, Terminal } from "lucide-react";
import { Asset } from "./AssetCard";

interface Props {
  asset: Asset | null;
  onClose: () => void;
}

export const AssetDetailDrawer = ({ asset, onClose }: Props) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-[480px] bg-bg-surface/95 backdrop-blur-xl border-l border-border-glass shadow-[-20px_0_50px_rgba(0,0,0,0.5)] transform transition-transform duration-300 z-50 ${asset ? "translate-x-0" : "translate-x-full"}`}
    >
      {asset && (
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border-glass flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${asset.status === "Online" ? "bg-accent-green" : asset.status === "Under Attack" ? "bg-accent-red" : "bg-text-secondary"}`}
                />
                <span className="text-xs font-bold text-text-secondary uppercase">
                  {asset.status}
                </span>
              </div>
              <h2 className="text-2xl font-orbitron font-bold text-text-primary">
                {asset.name}
              </h2>
              <p className="text-accent-blue font-mono text-sm mt-1">
                {asset.ip}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-text-secondary hover:text-text-primary rounded-full hover:bg-bg-deep transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase text-text-secondary mb-3 tracking-wider">
                System Information
              </h3>
              <div className="grid grid-cols-2 gap-4 bg-bg-deep p-4 rounded-xl border border-border-glass">
                <div>
                  <span className="block text-xs text-text-secondary">
                    Operating System
                  </span>
                  <span className="text-sm text-text-primary">
                    {asset.os} (64-bit)
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-text-secondary">
                    Agent Version
                  </span>
                  <span className="text-sm font-mono text-text-primary">
                    v{asset.agentVersion}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-text-secondary">
                    Uptime
                  </span>
                  <span className="text-sm text-text-primary">14d 2h 45m</span>
                </div>
                <div>
                  <span className="block text-xs text-text-secondary">
                    CPU / RAM
                  </span>
                  <span className="text-sm text-text-primary">
                    12% / 4.2 GB
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase text-text-secondary mb-3 tracking-wider">
                Agent Configuration
              </h3>
              <div className="bg-bg-deep p-4 rounded-xl border border-border-glass">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-text-secondary">
                    API Key (Partially Masked)
                  </span>
                  <button className="text-accent-cyan hover:text-white transition-colors">
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
                <div className="font-mono text-sm text-text-primary bg-bg-surface p-2 rounded border border-border-glass mb-4">
                  siem_live_8f92********************3a1
                </div>

                <span className="text-xs text-text-secondary block mb-2">
                  Log Paths Monitored
                </span>
                <ul className="list-disc list-inside text-sm text-text-primary space-y-1 font-mono text-xs">
                  <li>/var/log/auth.log</li>
                  <li>/var/log/syslog</li>
                  <li>/var/log/nginx/access.log</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase text-text-secondary mb-3 tracking-wider">
                Quick Actions
              </h3>
              <div className="flex gap-3">
                <button className="flex-1 py-2 bg-bg-deep border border-accent-blue/50 text-accent-blue rounded text-sm hover:bg-accent-blue/10 transition-colors flex items-center justify-center gap-2">
                  <Terminal className="w-4 h-4" /> View Logs
                </button>
                <button className="flex-1 py-2 bg-bg-deep border border-accent-red/50 text-accent-red rounded text-sm hover:bg-accent-red/10 transition-colors flex items-center justify-center gap-2">
                  Isolate Host
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
