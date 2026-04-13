import { useState, useEffect, useRef } from "react";
import Globe from "react-globe.gl";
import { Activity, ShieldAlert } from "lucide-react";

// Координаты защищаемого объекта (Алматы)
const TARGET_LAT = 43.222;
const TARGET_LNG = 76.851;

interface ArcData {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: string;
  time: number;
}

interface ThreatLog {
  id: number;
  ip: string;
  message: string;
  severity: string;
  time: string;
}

export const ThreatMapPage = () => {
  const globeEl = useRef<any>();
  const [arcs, setArcs] = useState<ArcData[]>([]);
  const [logs, setLogs] = useState<ThreatLog[]>([]);

  useEffect(() => {
    if (globeEl.current) {
      // 1. ВЫРАВНИВАЕМ КАМЕРУ: Смотрим ровно на цель (без смещения -20)
      globeEl.current.pointOfView(
        { lat: TARGET_LAT, lng: TARGET_LNG, altitude: 2.2 },
        2000,
      );

      // 2. ВРАЩЕНИЕ: Включаем медленное автоматическое вращение глобуса
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
    }

    const ws = new WebSocket("ws://127.0.0.1:8000/ws/alerts");

    ws.onmessage = (event) => {
      const alertData = JSON.parse(event.data);
      const msg = alertData.data;

      const isCritical = msg.includes("[CRITICAL]");
      const isWarning = msg.includes("[WARNING]");

      const color = isCritical ? "#ff003c" : isWarning ? "#ffaa00" : "#00d4ff";

      const startLat = (Math.random() - 0.5) * 160;
      const startLng = (Math.random() - 0.5) * 360;
      const fakeIp = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.x.x`;

      const newArc: ArcData = {
        startLat,
        startLng,
        endLat: TARGET_LAT,
        endLng: TARGET_LNG,
        color: color,
        time: Date.now(),
      };

      const newLog: ThreatLog = {
        id: Date.now(),
        ip: fakeIp,
        message: msg,
        severity: isCritical ? "CRITICAL" : isWarning ? "WARNING" : "INFO",
        time: new Date().toLocaleTimeString(),
      };

      setArcs((prev) => [...prev, newArc].slice(-15));
      setLogs((prev) => [newLog, ...prev].slice(0, 20));
    };

    return () => ws.close();
  }, []);

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)] gap-6">
      {/* ЛЕВАЯ ПАНЕЛЬ: Live Threat Feed */}
      <div className="flex flex-col w-full gap-4 lg:w-96">
        <div className="p-4 bg-bg-surface border border-border-glass rounded-xl flex items-center gap-3 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-red animate-pulse shadow-[0_0_8px_var(--accent-red)]"></div>
          <h2 className="font-bold tracking-wide font-orbitron text-text-primary">
            Live Threat Feed
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto bg-bg-surface border border-border-glass rounded-xl p-2 space-y-2 custom-scrollbar shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          {logs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 font-mono text-sm opacity-50 text-text-secondary">
              <ShieldAlert className="w-8 h-8 opacity-50" />
              <span>Ожидание данных от агента...</span>
            </div>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className="p-3 transition-colors border-b rounded border-border-glass/30 hover:bg-bg-deep/50"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="font-mono text-sm tracking-tight text-white">
                    {log.ip}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded border font-bold uppercase tracking-wider ${
                      log.severity === "CRITICAL"
                        ? "border-accent-red text-accent-red bg-accent-red/10"
                        : log.severity === "WARNING"
                          ? "border-accent-orange text-accent-orange bg-accent-orange/10"
                          : "border-accent-blue text-accent-blue bg-accent-blue/10"
                    }`}
                  >
                    {log.severity}
                  </span>
                </div>
                <div className="mb-1 font-mono text-xs truncate text-text-secondary opacity-70">
                  Target: SIEM Core
                </div>
                <div className="text-xs leading-relaxed text-text-primary line-clamp-2">
                  {log.message}
                </div>
                <div className="text-text-secondary text-[10px] mt-2 font-mono text-right opacity-50">
                  {log.time}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ПРАВАЯ ПАНЕЛЬ: 3D Глобус */}
      <div className="flex-1 bg-bg-surface border border-border-glass rounded-xl overflow-hidden relative shadow-[0_0_30px_rgba(0,212,255,0.03)] flex items-center justify-center cursor-move">
        <div className="absolute z-10 flex items-center gap-3 px-4 py-2 border rounded-lg top-4 right-4 bg-bg-deep/80 border-border-glass backdrop-blur-md">
          <Activity className="w-4 h-4 text-accent-cyan animate-pulse" />
          <span className="font-mono text-xs tracking-wider text-white">
            Global Sensors Active
          </span>
        </div>

        <div className="absolute z-10 flex gap-2 px-4 py-2 border rounded-lg bottom-4 left-4 bg-bg-deep/80 border-border-glass items-col backdrop-blur-md">
          <span className="font-mono text-xs text-text-secondary">
            Core Location:{" "}
          </span>
          <span className="font-mono text-xs font-bold text-accent-blue">
            ALMATY, KZ
          </span>
        </div>

        {/* Обновленный компонент глобуса:
          - Реалистичная текстура (blue-marble)
          - Карта высот (bumpImageUrl) для объема
          - Атмосфера со свечением
        */}
        <Globe
          ref={globeEl}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          showAtmosphere={true}
          atmosphereColor="#3a82f7"
          atmosphereAltitude={0.15}
          arcsData={arcs}
          arcStartLat={(d) => (d as ArcData).startLat}
          arcStartLng={(d) => (d as ArcData).startLng}
          arcEndLat={(d) => (d as ArcData).endLat}
          arcEndLng={(d) => (d as ArcData).endLng}
          arcColor={(d) => (d as ArcData).color}
          arcDashLength={0.4}
          arcDashGap={0.2}
          arcDashAnimateTime={1500}
          arcsTransitionDuration={0}
          pointsData={[
            { lat: TARGET_LAT, lng: TARGET_LNG, size: 0.1, color: "#00d4ff" },
          ]}
          pointColor="color"
          pointAltitude="size"
          pointRadius={0.7}
          pointResolution={32}
        />
      </div>
    </div>
  );
};
