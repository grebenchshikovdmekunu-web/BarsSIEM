export const nivoDarkTheme = {
  text: {
    fontSize: 12,
    fill: "var(--text-secondary)",
    fontFamily: "DM Sans, sans-serif",
  },
  axis: {
    domain: { line: { stroke: "var(--border-glass)", strokeWidth: 1 } },
    legend: { text: { fontSize: 12, fill: "var(--text-primary)" } },
    ticks: {
      line: { stroke: "var(--border-glass)", strokeWidth: 1 },
      text: { fontSize: 11, fill: "var(--text-secondary)" },
    },
  },
  grid: {
    line: {
      stroke: "var(--border-glass)",
      strokeWidth: 1,
      strokeDasharray: "4 4",
    },
  },
  legends: { text: { fill: "var(--text-primary)" } },
  tooltip: {
    container: {
      background: "var(--bg-surface)",
      color: "var(--text-primary)",
      fontSize: 12,
      borderRadius: "8px",
      border: "1px solid var(--border-glass)",
      boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
    },
  },
};
