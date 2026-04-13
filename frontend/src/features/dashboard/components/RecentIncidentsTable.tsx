import { GlassCard } from "@/shared/components/ui/GlassCard";
import { SeverityBadge } from "@/shared/components/ui/SeverityBadge";
import { Severity } from "@/utils/severityColors";

interface Incident {
  id: string;
  title: string;
  severity: Severity;
  asset: string;
  time: string;
  status: "Open" | "In Progress" | "Resolved";
}

const incidents: Incident[] = [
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
    title: "Malware Signature Detected",
    severity: "CRITICAL",
    asset: "Almaty Core Router",
    time: "3 hours ago",
    status: "Open",
  },
];

export const RecentIncidentsTable = () => {
  return (
    <GlassCard className="flex flex-col p-0 overflow-hidden">
      <div className="p-4 border-b border-border-glass">
        <h3 className="text-text-primary font-orbitron font-medium tracking-wide">
          Recent Incidents
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-bg-surface/50 text-text-secondary">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Severity</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Asset</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-glass">
            {incidents.map((inc) => (
              <tr
                key={inc.id}
                className="hover:bg-bg-surface/50 transition-colors"
              >
                <td className="px-4 py-3 font-mono text-xs text-accent-blue">
                  {inc.id}
                </td>
                <td className="px-4 py-3">
                  <SeverityBadge severity={inc.severity} />
                </td>
                <td className="px-4 py-3 text-text-primary">{inc.title}</td>
                <td className="px-4 py-3 text-text-secondary">{inc.asset}</td>
                <td className="px-4 py-3 text-text-secondary font-mono text-xs">
                  {inc.time}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      inc.status === "Open"
                        ? "bg-accent-red/20 text-accent-red"
                        : inc.status === "In Progress"
                          ? "bg-accent-orange/20 text-accent-orange"
                          : "bg-accent-green/20 text-accent-green"
                    }`}
                  >
                    {inc.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
};
