import { ResponsiveBar } from "@nivo/bar";
import { nivoDarkTheme } from "@/shared/components/charts/NivoTheme";
import { GlassCard } from "@/shared/components/ui/GlassCard";

const data = [
  { ip: "192.168.1.105", count: 1240 },
  { ip: "45.22.19.4", count: 980 },
  { ip: "10.0.0.52", count: 850 },
  { ip: "172.16.0.8", count: 620 },
  { ip: "188.43.2.1", count: 410 },
];

export const TopAttackSources = () => {
  return (
    <GlassCard className="flex flex-col">
      <h3 className="text-text-secondary text-sm font-medium mb-4">
        Top Attack Sources
      </h3>
      <div className="w-full h-[300px]">
        <ResponsiveBar
          data={data}
          keys={["count"]}
          indexBy="ip"
          margin={{ top: 10, right: 20, bottom: 40, left: 100 }}
          padding={0.3}
          layout="horizontal"
          colors="#ff2d55"
          theme={nivoDarkTheme}
          enableLabel={false}
          axisLeft={{ tickSize: 0, tickPadding: 10 }}
          axisBottom={{ tickSize: 0, tickPadding: 10 }}
        />
      </div>
    </GlassCard>
  );
};
