import { useState, useEffect } from "react";
import {
  Activity,
  AlertTriangle,
  ShieldAlert,
  Terminal,
  BarChart2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface Alert {
  id: number;
  message: string;
  time: string;
  severity: string;
}

const SEVERITY_COLORS: Record<string, string> = {
  CRITICAL: "#ff003c",
  WARNING: "#ffaa00",
  ALERT: "#ff5500",
  INFO: "#00d4ff",
};

const getSeverity = (msg: string) => {
  if (msg.includes("[CRITICAL]")) return "CRITICAL";
  if (msg.includes("[WARNING]")) return "WARNING";
  if (msg.includes("[ALERT]")) return "ALERT";
  return "INFO";
};

export const DashboardPage = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [stats, setStats] = useState([
    { name: "CRITICAL", count: 0, color: SEVERITY_COLORS.CRITICAL },
    { name: "WARNING", count: 0, color: SEVERITY_COLORS.WARNING },
    { name: "ALERT", count: 0, color: SEVERITY_COLORS.ALERT },
    { name: "INFO", count: 0, color: SEVERITY_COLORS.INFO },
  ]);

  useEffect(() => {
    // 1. ПОДГРУЗКА ИСТОРИИ ИЗ БД
    const fetchHistory = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/alerts/history?limit=50",
        );
        const data = await response.json();

        // Преобразуем данные из БД в формат интерфейса Alert
        const historyAlerts = data.map((item: any) => ({
          id: item.id,
          message: item.message,
          time: new Date(item.timestamp).toLocaleTimeString(),
          severity: item.severity,
        }));

        setAlerts(historyAlerts);

        // Считаем статистику для графиков на основе истории
        const counts = { CRITICAL: 0, WARNING: 0, ALERT: 0, INFO: 0 };
        data.forEach((item: any) => {
          if (counts[item.severity as keyof typeof counts] !== undefined) {
            counts[item.severity as keyof typeof counts]++;
          }
        });

        setStats((prev) =>
          prev.map((s) => ({
            ...s,
            count: counts[s.name as keyof typeof counts] || 0,
          })),
        );
      } catch (err) {
        console.error("Ошибка загрузки истории:", err);
      }
    };

    fetchHistory();

    // 2. ПОДКЛЮЧЕНИЕ К WEBSOCKET ДЛЯ ОБНОВЛЕНИЙ В РЕАЛЬНОМ ВРЕМЕНИ
    const ws = new WebSocket("ws://127.0.0.1:8000/ws/alerts");

    ws.onopen = () => setIsConnected(true);

    ws.onmessage = (event) => {
      const newAlertData = JSON.parse(event.data);
      const severity = getSeverity(newAlertData.data);

      const newAlert = {
        id: Date.now(),
        message: newAlertData.data,
        time: new Date().toLocaleTimeString(),
        severity: severity,
      };

      setAlerts((prev) => [newAlert, ...prev].slice(0, 50));

      setStats((prevStats) =>
        prevStats.map((stat) =>
          stat.name === severity ? { ...stat, count: stat.count + 1 } : stat,
        ),
      );
    };

    ws.onclose = () => setIsConnected(false);

    return () => ws.close();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 mt-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-1">
        {/* Status Card */}
        <div className="p-6 bg-bg-surface border border-border-glass rounded-xl shadow-[0_0_15px_rgba(0,212,255,0.05)]">
          <h2 className="flex items-center gap-2 mb-4 text-xl font-orbitron text-text-primary">
            <Activity className="w-5 h-5 text-accent-blue" />
            System Core
          </h2>
          <div className="flex items-center gap-3 text-sm">
            <div
              className={`w-3 h-3 rounded-full ${isConnected ? "bg-accent-green animate-pulse" : "bg-accent-red"}`}
            ></div>
            <span
              className={isConnected ? "text-accent-green" : "text-accent-red"}
            >
              {isConnected ? "WebSocket Linked" : "Connection Lost"}
            </span>
          </div>
        </div>

        {/* Total Events Card */}
        <div className="p-6 bg-bg-surface border border-border-glass rounded-xl shadow-[0_0_15px_rgba(0,212,255,0.05)]">
          <h2 className="flex items-center gap-2 mb-4 text-xl font-orbitron text-text-primary">
            <ShieldAlert className="w-5 h-5 text-accent-cyan" />
            Total Incidents
          </h2>
          <div className="font-mono text-4xl text-accent-blue">
            {stats.reduce((acc, curr) => acc + curr.count, 0)}
          </div>
        </div>

        {/* Live Chart */}
        <div className="p-6 bg-bg-surface border border-border-glass rounded-xl shadow-[0_0_15px_rgba(0,212,255,0.05)] h-[250px] flex flex-col">
          <h2 className="flex items-center gap-2 mb-4 text-xl font-orbitron text-text-primary">
            <BarChart2 className="w-5 h-5 text-accent-blue" />
            Threat Profile
          </h2>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats}
                margin={{ top: 0, right: 0, left: -25, bottom: 0 }}
              >
                <XAxis
                  dataKey="name"
                  stroke="#6b7280"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#6b7280"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  contentStyle={{
                    backgroundColor: "#0a0f1c",
                    border: "1px solid #1e293b",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {stats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Live Stream Card */}
      <div className="lg:col-span-2 p-6 bg-bg-surface border border-border-glass rounded-xl shadow-[0_0_15px_rgba(0,212,255,0.05)] flex flex-col h-[740px]">
        <h2 className="flex items-center gap-2 mb-4 text-xl font-orbitron text-text-primary">
          <Terminal className="w-5 h-5 text-accent-blue" />
          Live Event Stream
        </h2>

        <div className="flex-1 p-4 space-y-3 overflow-y-auto font-mono text-sm border rounded-lg bg-bg-deep/50 border-border-glass/50 custom-scrollbar">
          {alerts.length === 0 ? (
            <div className="flex items-center justify-center h-full opacity-50 text-text-secondary">
              Инициализация потока...
            </div>
          ) : (
            alerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex gap-4 items-start p-2 border-l-2 rounded-r animate-fade-in-right bg-opacity-10
                  ${
                    alert.severity === "CRITICAL"
                      ? "border-[#ff003c] bg-[#ff003c]/10 text-[#ff003c]"
                      : alert.severity === "WARNING"
                        ? "border-[#ffaa00] bg-[#ffaa00]/10 text-[#ffaa00]"
                        : alert.severity === "ALERT"
                          ? "border-[#ff5500] bg-[#ff5500]/10 text-[#ff5500]"
                          : "border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff]"
                  }
                `}
              >
                <span className="opacity-70 whitespace-nowrap">
                  [{alert.time}]
                </span>
                <span className="flex-1">{alert.message}</span>
                {alert.severity === "CRITICAL" && (
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
