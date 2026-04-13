export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "INFO";

export const severityColors: Record<Severity, string> = {
  CRITICAL: "text-accent-red border-accent-red bg-accent-red/10",
  HIGH: "text-accent-orange border-accent-orange bg-accent-orange/10",
  MEDIUM: "text-accent-blue border-accent-blue bg-accent-blue/10",
  INFO: "text-text-secondary border-border-glass bg-bg-surface",
};
