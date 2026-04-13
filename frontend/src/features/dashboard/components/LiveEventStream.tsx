import { useState, useEffect } from "react";
import { GlassCard } from "@/shared/components/ui/GlassCard";
import { Severity, SeverityBadge } from "@/shared/components/ui/SeverityBadge";

interface LogEvent {
  id: string;
  timestamp: string;
  severity: Severity;
  asset: string;
  type: string;
  ip: string;
  message: string;
}

const ASSETS = [
  "Smart City Gateway",
  "Almaty Core Router",
  "DB-Cluster-01",
  "Traffic-Auth-Server",
];
const TYPES = [
  "Failed Login",
  "Port Scan",
  "SQL Injection Attempt",
  "Unusual Traffic",
];
const SEVERITIES: Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "INFO"];

const generateEvent = (): LogEvent => ({
  id: Math.random().toString(36).substring(2, 9),
  timestamp: new Date().toLocaleTimeString("ru-RU", { hour12: false }),
  severity: SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)],
  asset: ASSETS[Math.floor(Math.random() * ASSETS.length)],
  type: TYPES[Math.floor(Math.random() * TYPES.length)],
  ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
  message: "Suspicious activity detected in network flow.",
});

const initialLogs = Array.from({ length: 50 }, generateEvent);

export const LiveEventStream = () => {
  const [logs, setLogs] = useState<LogEvent[]>(initialLogs);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      setLogs((prev) => [generateEvent(), ...prev].slice(0, 100)); // Ограничим 100 для производительности без List
    }, 1500);
    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <GlassCard className="h-full flex flex-col p-0 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border-glass shrink-0">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${isLive ? "bg-accent-green animate-pulse" : "bg-text-secondary"}`}
          />
          <h3 className="text-text-primary font-orbitron font-medium tracking-wide">
            Live Event Stream
          </h3>
        </div>
        <button
          onClick={() => setIsLive(!isLive)}
          className="text-xs text-text-secondary hover:text-text-primary uppercase font-bold"
        >
          {isLive ? "Pause" : "Resume"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar bg-bg-deep/50">
        {logs.map((log) => {
          const borderColor =
            log.severity === "CRITICAL"
              ? "border-l-accent-red"
              : log.severity === "HIGH"
                ? "border-l-accent-orange"
                : log.severity === "MEDIUM"
                  ? "border-l-accent-blue"
                  : "border-l-border-glass";

          return (
            <div key={log.id} className="pr-2">
              <div
                className={`flex items-center gap-3 p-2 text-sm border-b border-border-glass bg-bg-surface/50 border-l-4 ${borderColor} hover:bg-bg-surface transition-colors`}
              >
                <span className="text-text-secondary font-mono text-[10px] w-20 shrink-0">
                  {log.timestamp}
                </span>
                <div className="w-20 shrink-0">
                  <SeverityBadge severity={log.severity} />
                </div>
                <span className="text-text-primary font-medium w-36 shrink-0 truncate">
                  {log.asset}
                </span>
                <span className="text-accent-cyan font-mono text-[10px] w-28 shrink-0">
                  {log.ip}
                </span>
                <span className="text-text-secondary truncate flex-1 text-xs">
                  {log.type} - {log.message}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};
