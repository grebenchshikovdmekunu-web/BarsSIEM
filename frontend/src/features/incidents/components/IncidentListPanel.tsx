import { GlassCard } from "@/shared/components/ui/GlassCard";
import { SeverityBadge } from "@/shared/components/ui/SeverityBadge";
import { Severity } from "@/utils/severityColors";

export interface Incident {
  id: string;
  title: string;
  severity: Severity;
  asset: string;
  time: string;
  status: "Open" | "In Progress" | "Resolved";
}

const mockIncidents: Incident[] = [
  {
    id: "INC-1042",
    title: "Multiple Failed Logins",
    severity: "HIGH",
    asset: "Smart City Gateway",
    time: "10 min ago",
    status: "Open",
  },
  {
    id: "INC-1041",
    title: "Unauthorized DB Access",
    severity: "CRITICAL",
    asset: "DB-Cluster-01",
    time: "45 min ago",
    status: "In Progress",
  },
  {
    id: "INC-1040",
    title: "Unusual Outbound Traffic",
    severity: "MEDIUM",
    asset: "Traffic-Auth-Server",
    time: "2 hours ago",
    status: "Resolved",
  },
  {
    id: "INC-1039",
    title: "Malware Signature",
    severity: "CRITICAL",
    asset: "Almaty Core Router",
    time: "3 hours ago",
    status: "Open",
  },
  {
    id: "INC-1038",
    title: "Port Scan Detected",
    severity: "INFO",
    asset: "DMZ-Firewall",
    time: "5 hours ago",
    status: "Resolved",
  },
];

interface Props {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const IncidentListPanel = ({ selectedId, onSelect }: Props) => {
  return (
    <GlassCard className="h-full flex flex-col p-0 overflow-hidden">
      <div className="p-4 border-b border-border-glass bg-bg-surface/50">
        <h2 className="font-orbitron font-bold text-text-primary">
          Incident Queue
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {mockIncidents.map((inc) => (
          <div
            key={inc.id}
            onClick={() => onSelect(inc.id)}
            className={`p-4 border-b border-border-glass cursor-pointer transition-colors border-l-4 ${
              selectedId === inc.id
                ? "bg-bg-surface border-l-accent-blue"
                : "hover:bg-bg-surface/50 border-l-transparent"
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-mono text-xs text-accent-blue">
                {inc.id}
              </span>
              <SeverityBadge severity={inc.severity} />
            </div>
            <h3 className="text-text-primary font-medium text-sm mb-1">
              {inc.title}
            </h3>
            <div className="flex justify-between text-xs text-text-secondary">
              <span>{inc.asset}</span>
              <span>{inc.time}</span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
