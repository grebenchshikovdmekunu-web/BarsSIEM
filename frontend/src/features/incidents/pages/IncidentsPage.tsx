import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Download,
  AlertTriangle,
  ShieldAlert,
  MoreVertical,
  RefreshCw,
} from "lucide-react";

interface Incident {
  id: number;
  message: string;
  severity: string;
  timestamp: string;
}

export const IncidentsPage = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Состояния для фильтрации
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("ALL");

  const fetchIncidents = async () => {
    setIsLoading(true);
    try {
      // Берем последние 100 событий из нашего бэкенда
      const response = await fetch(
        "http://127.0.0.1:8000/api/alerts/history?limit=100",
      );
      const data = await response.json();

      const formattedData = data.map((item: any) => ({
        id: item.id,
        message: item.message,
        severity: item.severity,
        timestamp: new Date(item.timestamp).toLocaleString(),
      }));

      setIncidents(formattedData);
    } catch (error) {
      console.error("Ошибка загрузки инцидентов:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  // Логика фильтрации на клиенте
  const filteredIncidents = incidents.filter((inc) => {
    const matchesSearch = inc.message
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesSeverity =
      severityFilter === "ALL" || inc.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] gap-6">
      {/* Заголовок страницы */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wider text-white font-orbitron">
            <ShieldAlert className="w-6 h-6 text-accent-blue" />
            Incident Response Center
          </h1>
          <p className="mt-1 font-mono text-sm text-text-secondary">
            Анализ и расследование зафиксированных угроз
          </p>
        </div>
        <div className="text-right">
          <div className="font-mono text-3xl font-bold text-white">
            {filteredIncidents.length}
          </div>
          <div className="text-xs tracking-wider uppercase text-text-secondary">
            Events Found
          </div>
        </div>
      </div>

      {/* Панель управления (Тулбар) */}
      <div className="bg-bg-surface border border-border-glass rounded-xl p-4 flex flex-wrap gap-4 items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
        {/* Поиск и фильтры */}
        <div className="flex gap-4 flex-1 min-w-[300px]">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-text-secondary" />
            <input
              type="text"
              placeholder="Поиск по сигнатурам, IP, портам..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2 pl-10 pr-4 text-sm text-white transition-colors border rounded-lg bg-bg-deep border-border-glass focus:outline-none focus:border-accent-blue"
            />
          </div>

          <div className="relative">
            <Filter className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-text-secondary" />
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="py-2 pl-10 pr-10 text-sm text-white transition-colors border rounded-lg appearance-none cursor-pointer bg-bg-deep border-border-glass focus:outline-none focus:border-accent-blue"
            >
              <option value="ALL">All Severities</option>
              <option value="CRITICAL">Critical Only</option>
              <option value="WARNING">Warnings</option>
              <option value="INFO">Info</option>
            </select>
          </div>
        </div>

        {/* Кнопки действий */}
        <div className="flex gap-3">
          <button
            onClick={fetchIncidents}
            className="p-2 transition-all border rounded-lg border-border-glass text-text-secondary hover:text-white hover:border-accent-blue hover:bg-accent-blue/10"
            title="Обновить данные"
          >
            <RefreshCw
              className={`w-5 h-5 ${isLoading ? "animate-spin text-accent-blue" : ""}`}
            />
          </button>

          {/* РАБОЧАЯ КНОПКА СКАЧИВАНИЯ */}
          <button
            onClick={() =>
              window.open("http://127.0.0.1:8000/api/alerts/export", "_blank")
            }
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold transition-all border rounded-lg bg-bg-surface border-border-glass text-text-primary hover:border-accent-blue hover:text-white"
          >
            <Download className="w-4 h-4" /> Export TXT
          </button>
        </div>
      </div>

      {/* Таблица */}
      <div className="flex-1 bg-bg-surface border border-border-glass rounded-xl overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
        <div className="flex-1 overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 border-b bg-bg-deep/50 border-border-glass backdrop-blur-md">
              <tr>
                <th className="px-6 py-4 text-xs font-medium tracking-wider uppercase text-text-secondary">
                  ID
                </th>
                <th className="px-6 py-4 text-xs font-medium tracking-wider uppercase text-text-secondary">
                  Timestamp
                </th>
                <th className="px-6 py-4 text-xs font-medium tracking-wider uppercase text-text-secondary">
                  Severity
                </th>
                <th className="w-1/2 px-6 py-4 text-xs font-medium tracking-wider uppercase text-text-secondary">
                  Event Details
                </th>
                <th className="px-6 py-4 text-xs font-medium tracking-wider text-right uppercase text-text-secondary">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass/30">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 font-mono text-center text-text-secondary"
                  >
                    <RefreshCw className="w-6 h-6 mx-auto mb-3 opacity-50 animate-spin" />
                    Извлечение записей из ядра...
                  </td>
                </tr>
              ) : filteredIncidents.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 font-mono text-center text-text-secondary"
                  >
                    Событий по заданным критериям не найдено.
                  </td>
                </tr>
              ) : (
                filteredIncidents.map((incident) => (
                  <tr
                    key={incident.id}
                    className="transition-colors hover:bg-bg-deep/40 group"
                  >
                    <td className="px-6 py-3 font-mono text-sm text-text-secondary">
                      #{incident.id.toString().padStart(4, "0")}
                    </td>
                    <td className="px-6 py-3 font-mono text-sm text-text-primary whitespace-nowrap">
                      {incident.timestamp}
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-bold uppercase tracking-wider ${
                          incident.severity === "CRITICAL"
                            ? "border-accent-red text-accent-red bg-accent-red/10"
                            : incident.severity === "WARNING"
                              ? "border-accent-orange text-accent-orange bg-accent-orange/10"
                              : incident.severity === "ALERT"
                                ? "border-[#ff5500] text-[#ff5500] bg-[#ff5500]/10"
                                : "border-accent-blue text-accent-blue bg-accent-blue/10"
                        }`}
                      >
                        {incident.severity === "CRITICAL" && (
                          <AlertTriangle className="w-3 h-3" />
                        )}
                        {incident.severity}
                      </span>
                    </td>
                    <td className="max-w-xl px-6 py-3 font-mono text-sm leading-relaxed truncate text-text-primary">
                      {incident.message}
                    </td>
                    <td className="px-6 py-3 text-right">
                      <button className="p-1.5 text-text-secondary hover:text-accent-blue rounded opacity-0 group-hover:opacity-100 transition-all">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
