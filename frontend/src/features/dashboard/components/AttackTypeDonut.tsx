import { ResponsivePie } from "@nivo/pie";
import { nivoDarkTheme } from "@/shared/components/charts/NivoTheme";
import { GlassCard } from "@/shared/components/ui/GlassCard";

const data = [
  { id: "Brute Force", value: 450, color: "#ff9f0a" },
  { id: "DDoS", value: 120, color: "#ff2d55" },
  { id: "Malware", value: 200, color: "#00d4ff" },
];

export const AttackTypeDonut = () => {
  return (
    <GlassCard className="flex flex-col">
      <h3 className="text-text-secondary text-sm font-medium mb-4 text-center">
        Attack Distribution
      </h3>
      <div className="w-full h-[280px] relative">
        <ResponsivePie
          data={data}
          theme={nivoDarkTheme}
          margin={{ top: 10, right: 10, bottom: 50, left: 100 }}
          innerRadius={0.6}
          padAngle={2}
          cornerRadius={4}
          colors={{ datum: "data.color" }}
          enableArcLinkLabels={false}
          legends={[
            {
              anchor: "bottom",
              direction: "row",
              translateY: 40,
              itemWidth: 80,
              itemHeight: 18,
              itemTextColor: "#7a9bbf",
              symbolSize: 10,
              symbolShape: "circle",
            },
          ]}
        />
      </div>
    </GlassCard>
  );
};
