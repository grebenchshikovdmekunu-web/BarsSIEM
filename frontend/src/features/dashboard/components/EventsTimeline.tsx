import { ResponsiveLine } from "@nivo/line";
import { nivoDarkTheme } from "@/shared/components/charts/NivoTheme";
import { GlassCard } from "@/shared/components/ui/GlassCard";

const data = [
  {
    id: "CRITICAL",
    color: "var(--accent-red)",
    data: [
      { x: "00:00", y: 12 },
      { x: "04:00", y: 15 },
      { x: "08:00", y: 45 },
      { x: "12:00", y: 20 },
      { x: "16:00", y: 10 },
      { x: "20:00", y: 5 },
      { x: "24:00", y: 8 },
    ],
  },
  {
    id: "HIGH",
    color: "var(--accent-orange)",
    data: [
      { x: "00:00", y: 40 },
      { x: "04:00", y: 30 },
      { x: "08:00", y: 90 },
      { x: "12:00", y: 65 },
      { x: "16:00", y: 45 },
      { x: "20:00", y: 35 },
      { x: "24:00", y: 50 },
    ],
  },
  {
    id: "MEDIUM",
    color: "var(--accent-blue)",
    data: [
      { x: "00:00", y: 120 },
      { x: "04:00", y: 95 },
      { x: "08:00", y: 210 },
      { x: "12:00", y: 180 },
      { x: "16:00", y: 140 },
      { x: "20:00", y: 110 },
      { x: "24:00", y: 130 },
    ],
  },
];

export const EventsTimeline = () => {
  return (
    <GlassCard className="flex flex-col">
      <h3 className="text-text-secondary text-sm font-medium mb-4">
        Events Timeline (24h)
      </h3>
      <div className="w-full h-[300px]">
        <ResponsiveLine
          data={data}
          theme={nivoDarkTheme}
          margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
          xScale={{ type: "point" }}
          yScale={{
            type: "linear",
            min: "auto",
            max: "auto",
            stacked: false,
            reverse: false,
          }}
          curve="monotoneX"
          axisTop={null}
          axisRight={null}
          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
          }}
          colors={{ datum: "color" }}
          enablePoints={true}
          pointSize={8}
          pointColor={{ theme: "background" }}
          pointBorderWidth={2}
          pointBorderColor={{ from: "serieColor" }}
          enableArea={true}
          areaOpacity={0.1}
          useMesh={true}
          legends={[
            {
              anchor: "top",
              direction: "row",
              justify: false,
              translateX: 0,
              translateY: -20,
              itemsSpacing: 0,
              itemDirection: "left-to-right",
              itemWidth: 80,
              itemHeight: 20,
              itemOpacity: 0.75,
              symbolSize: 12,
              symbolShape: "circle",
            },
          ]}
        />
      </div>
    </GlassCard>
  );
};
