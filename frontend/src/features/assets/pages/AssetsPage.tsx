import { useState, useEffect } from "react";
import {
  Server,
  Cpu,
  Database,
  Activity,
  Search,
  RefreshCw,
} from "lucide-react";

interface Asset {
  id: number;
  name: string;
  ip: string;
  os: string;
  status: string;
  load: string;
}

export const AssetsPage = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchAssets = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:8000/api/core/assets");
      const data = await response.json();
      setAssets(data);
    } catch (error) {
      console.error("Ошибка загрузки активов:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const filteredAssets = assets.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.ip.includes(search),
  );

  return (
    <div className="space-y-6">
      {/* Шапка */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wider text-white font-orbitron">
            <Server className="w-6 h-6 text-accent-blue" />
            System Assets
          </h1>
          <p className="mt-1 font-mono text-sm text-text-secondary">
            Monitored endpoints and infrastructure
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={fetchAssets}
            className="p-2 transition-colors border border-transparent rounded-lg text-text-secondary hover:text-accent-blue hover:border-border-glass"
          >
            <RefreshCw
              className={`w-5 h-5 ${isLoading ? "animate-spin text-accent-blue" : ""}`}
            />
          </button>
          <div className="relative w-64">
            <Search className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-text-secondary" />
            <input
              type="text"
              placeholder="Search assets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full py-2 pl-10 pr-4 text-sm text-white border rounded-lg bg-bg-surface border-border-glass focus:outline-none focus:border-accent-blue"
            />
          </div>
        </div>
      </div>

      {/* Сетка Активов */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 font-mono col-span-full text-text-secondary">
            <RefreshCw className="w-8 h-8 mb-4 opacity-50 animate-spin" />
            Сканирование сети...
          </div>
        ) : filteredAssets.length === 0 ? (
          <div className="py-10 font-mono text-center col-span-full text-text-secondary">
            Активы не найдены.
          </div>
        ) : (
          filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className="bg-bg-surface border border-border-glass rounded-xl p-6 hover:border-accent-blue/50 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.2)] group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 transition-colors border bg-bg-deep rounded-xl border-border-glass group-hover:border-accent-blue/50">
                  <Database
                    className={`w-6 h-6 ${asset.status === "Online" ? "text-accent-blue" : "text-text-secondary"}`}
                  />
                </div>
                <div
                  className={`flex items-center gap-2 px-2.5 py-1 rounded border text-[10px] font-bold uppercase tracking-wider ${
                    asset.status === "Online"
                      ? "bg-accent-green/10 text-accent-green border-accent-green/30"
                      : "bg-accent-red/10 text-accent-red border-accent-red/30"
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${asset.status === "Online" ? "bg-accent-green animate-pulse" : "bg-accent-red"}`}
                  ></div>
                  {asset.status}
                </div>
              </div>

              <h3 className="mb-1 text-xl font-bold text-white">
                {asset.name}
              </h3>
              <p className="mb-6 font-mono text-sm text-accent-cyan">
                {asset.ip}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border-glass/50">
                <div>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-1">
                    OS System
                  </p>
                  <p className="font-mono text-sm text-text-primary">
                    {asset.os}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-1">
                    Resource Load
                  </p>
                  <div className="flex items-center gap-2">
                    <Activity
                      className={`w-4 h-4 ${asset.load === "High" ? "text-accent-orange" : "text-accent-green"}`}
                    />
                    <p className="font-mono text-sm text-text-primary">
                      {asset.load}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
