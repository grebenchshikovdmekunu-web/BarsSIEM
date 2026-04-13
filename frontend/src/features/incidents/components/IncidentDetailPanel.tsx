import { useState } from "react";
import { ShieldAlert, X, Terminal, Server, Activity } from "lucide-react";
import { GlassCard } from "@/shared/components/ui/GlassCard";

export const IncidentDetailPanel = ({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) => {
  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = ["Overview", "Timeline", "Raw Logs"];

  return (
    <GlassCard className="h-full flex flex-col p-0 overflow-hidden relative">
      {/* Header */}
      <div className="p-4 border-b border-border-glass flex justify-between items-center bg-bg-surface/50">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-accent-red" />
          <h2 className="font-orbitron font-bold text-text-primary tracking-wide">
            Incident {id}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-text-primary"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col border-r border-border-glass">
          {/* Tabs */}
          <div className="flex border-b border-border-glass px-4 gap-6 bg-bg-surface/30">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-accent-blue text-accent-blue"
                    : "border-transparent text-text-secondary hover:text-text-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content (Mock) */}
          <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
            {activeTab === "Overview" && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs text-text-secondary uppercase mb-2">
                    Description
                  </h4>
                  <p className="text-sm text-text-primary">
                    Attacker attempted multiple SSH logins using common
                    credentials from a known malicious IP subnet. Associated
                    with Brute Force tactics.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-bg-surface rounded border border-border-glass">
                    <span className="text-xs text-text-secondary block mb-1">
                      Target Asset
                    </span>
                    <span className="text-sm font-mono text-accent-cyan flex items-center gap-2">
                      <Server className="w-4 h-4" /> DB-Cluster-01
                    </span>
                  </div>
                  <div className="p-3 bg-bg-surface rounded border border-border-glass">
                    <span className="text-xs text-text-secondary block mb-1">
                      Source IP
                    </span>
                    <span className="text-sm font-mono text-accent-red flex items-center gap-2">
                      <Activity className="w-4 h-4" /> 45.22.19.4
                    </span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "Raw Logs" && (
              <div className="bg-bg-deep p-4 rounded font-mono text-xs text-text-secondary border border-border-glass h-full">
                {`{
  "timestamp": "2026-04-12T10:42:01Z",
  "event.action": "ssh_login_failed",
  "source.ip": "45.22.19.4",
  "user.name": "root",
  "message": "Failed password for root from 45.22.19.4 port 54812 ssh2"
}`}
              </div>
            )}
          </div>
        </div>

        {/* Active Response Sidebar */}
        <div className="w-[240px] bg-bg-surface/20 flex flex-col p-4">
          <h4 className="text-xs text-text-secondary uppercase font-bold mb-4 tracking-wider">
            Active Response
          </h4>
          <div className="space-y-3">
            <button className="w-full py-2 px-3 bg-bg-surface border border-accent-red/50 text-accent-red rounded text-sm hover:bg-accent-red/10 transition-colors flex items-center gap-2">
              🔴 Isolate Host
            </button>
            <button className="w-full py-2 px-3 bg-bg-surface border border-accent-orange/50 text-accent-orange rounded text-sm hover:bg-accent-orange/10 transition-colors flex items-center gap-2">
              🚫 Block IP
            </button>
            <button className="w-full py-2 px-3 bg-bg-surface border border-border-glass text-text-primary rounded text-sm hover:bg-bg-surface/80 transition-colors flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Run Script
            </button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
