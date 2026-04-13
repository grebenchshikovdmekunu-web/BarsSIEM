import { useState, useEffect } from "react";
import {
  Users,
  Bell,
  Key,
  FileText,
  Activity,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Plus,
  Send,
  Save,
  RefreshCw,
} from "lucide-react";

const TABS = [
  { id: "users", label: "User Management", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "apikeys", label: "API Keys", icon: Key },
  { id: "audit", label: "Audit Log", icon: FileText },
  { id: "system", label: "System Info", icon: Activity },
];

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("users");

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] w-full gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-orbitron text-text-primary">
          System Settings
        </h1>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Left Sidebar (Tabs) */}
        <div className="w-[260px] flex-shrink-0 p-4 h-full flex flex-col gap-2 bg-bg-surface border border-border-glass rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors w-full text-left ${
                activeTab === tab.id
                  ? "bg-accent-blue/10 text-accent-blue border border-accent-blue/30 shadow-[inset_0_0_10px_rgba(0,212,255,0.1)]"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-deep/50"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="flex flex-col flex-1 p-0 overflow-y-auto custom-scrollbar bg-bg-surface border border-border-glass rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          {activeTab === "users" && <UsersTab />}
          {activeTab === "system" && <SystemTab />}
          {activeTab === "audit" && <AuditTab />}
          {activeTab === "notifications" && <NotificationsTab />}
          {activeTab === "apikeys" && <ApiKeysTab />}
        </div>
      </div>
    </div>
  );
};

// --- РАБОЧИЙ КОМПОНЕНТ УВЕДОМЛЕНИЙ (СВЯЗАН С БАЗОЙ) ---
const NotificationsTab = () => {
  const [settings, setSettings] = useState({
    tg_enabled: false,
    tg_bot_token: "",
    tg_chat_id: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/core/settings");
        const data = await res.json();
        setSettings({
          tg_enabled: data.tg_enabled || false,
          tg_bot_token: data.tg_bot_token || "",
          tg_chat_id: data.tg_chat_id || "",
        });
      } catch (err) {
        console.error("Failed to load settings");
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("idle");
    try {
      await fetch("http://127.0.0.1:8000/api/core/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      setSaveStatus("success");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } catch (err) {
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestTg = async () => {
    await fetch("http://127.0.0.1:8000/api/core/settings/test-tg", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    alert("Тестовое сообщение отправлено! Проверь Telegram.");
  };

  if (isLoading)
    return (
      <div className="flex items-center gap-3 p-6 text-text-secondary">
        <RefreshCw className="w-5 h-5 animate-spin" /> Loading configs...
      </div>
    );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-text-primary">
            Notification Channels
          </h2>
          <p className="mt-1 text-xs text-text-secondary">
            Configure where CRITICAL alerts are sent
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 text-sm transition-all border rounded bg-bg-deep border-border-glass text-text-primary hover:border-accent-blue hover:text-white disabled:opacity-50"
        >
          {isSaving ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : saveStatus === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-accent-green" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saveStatus === "success" ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div
          className={`p-6 border bg-bg-deep rounded-xl transition-all ${settings.tg_enabled ? "border-accent-blue/50 shadow-[0_0_20px_rgba(0,212,255,0.05)]" : "border-border-glass"}`}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="flex items-center gap-3 text-lg font-bold text-text-primary">
              <span
                className={`w-3 h-3 rounded-full ${settings.tg_enabled ? "bg-accent-blue animate-pulse" : "bg-text-secondary"}`}
              ></span>
              Telegram Bot
            </h3>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={settings.tg_enabled}
                onChange={(e) =>
                  setSettings({ ...settings, tg_enabled: e.target.checked })
                }
              />
              <div className="w-11 h-6 bg-bg-surface peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text-secondary peer-checked:after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-blue"></div>
            </label>
          </div>

          <div
            className={`space-y-4 transition-opacity ${settings.tg_enabled ? "opacity-100" : "opacity-50 pointer-events-none"}`}
          >
            <div>
              <label className="text-xs font-bold tracking-wider uppercase text-text-secondary">
                Bot Token (from BotFather)
              </label>
              <input
                type="password"
                value={settings.tg_bot_token}
                onChange={(e) =>
                  setSettings({ ...settings, tg_bot_token: e.target.value })
                }
                placeholder="123456789:ABCDEF..."
                className="w-full p-2.5 mt-1 font-mono text-sm border rounded-lg bg-bg-surface border-border-glass text-accent-cyan focus:outline-none focus:border-accent-blue"
              />
            </div>
            <div>
              <label className="text-xs font-bold tracking-wider uppercase text-text-secondary">
                Chat ID
              </label>
              <input
                type="text"
                value={settings.tg_chat_id}
                onChange={(e) =>
                  setSettings({ ...settings, tg_chat_id: e.target.value })
                }
                placeholder="-1001234567890"
                className="w-full p-2.5 mt-1 font-mono text-sm border rounded-lg bg-bg-surface border-border-glass text-text-primary focus:outline-none focus:border-accent-blue"
              />
            </div>
            <button
              onClick={handleTestTg}
              className="flex items-center justify-center w-full gap-2 py-2.5 mt-4 text-sm font-bold transition-all border rounded-lg bg-bg-surface border-border-glass text-accent-cyan hover:bg-accent-blue hover:text-bg-deep hover:border-transparent"
            >
              <Send className="w-4 h-4" /> Send Test Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- ТВОИ ОРИГИНАЛЬНЫЕ ЗАГЛУШКИ ДЛЯ ОСТАЛЬНЫХ ВКЛАДОК ---
const UsersTab = () => {
  const mockUsers = [
    {
      id: 1,
      name: "ZMP Admin (Тёмыч)",
      email: "admin@siem.local",
      role: "Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Security Analyst 1",
      email: "analyst1@siem.local",
      role: "Analyst",
      status: "Active",
    },
  ];
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 border-b border-border-glass bg-bg-surface/30">
        <div>
          <h2 className="text-lg font-bold text-text-primary">
            User Management
          </h2>
        </div>
        <button className="px-4 py-2 text-sm font-bold transition-all rounded bg-accent-blue text-bg-deep hover:brightness-110">
          + Invite User
        </button>
      </div>
      <div className="p-6">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase border-b text-text-secondary border-border-glass">
            <tr>
              <th className="pb-3">Name</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-glass">
            {mockUsers.map((u) => (
              <tr key={u.id} className="hover:bg-bg-deep/50">
                <td className="py-4 font-bold text-white">{u.name}</td>
                <td className="py-4">
                  <span className="px-2 py-1 text-[10px] font-bold rounded border border-accent-cyan text-accent-cyan">
                    {u.role}
                  </span>
                </td>
                <td className="py-4">
                  <span className="px-2 py-1 text-xs font-bold rounded text-accent-green bg-accent-green/10">
                    {u.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SystemTab = () => (
  <div className="p-6 font-mono text-white opacity-50">
    System Info Module - In Development...
  </div>
);
const AuditTab = () => (
  <div className="p-6 font-mono text-white opacity-50">
    Audit Log Module - In Development...
  </div>
);
const ApiKeysTab = () => (
  <div className="p-6 font-mono text-white opacity-50">
    API Keys Module - In Development...
  </div>
);
