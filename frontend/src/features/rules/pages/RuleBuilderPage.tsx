import { useState, useEffect } from "react";
import {
  ShieldAlert,
  Plus,
  Play,
  MoreVertical,
  ToggleLeft as Toggle,
  RefreshCw,
  X,
  Save,
} from "lucide-react";

interface Rule {
  id: number;
  name: string;
  condition: string;
  severity: string;
  active: boolean;
}

export const RuleBuilderPage = () => {
  const [rules, setRules] = useState<Rule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Состояния для модального окна
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRule, setNewRule] = useState({
    name: "",
    condition: "",
    severity: "WARNING",
  });
  const [isSaving, setIsSaving] = useState(false);

  const fetchRules = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:8000/api/core/rules");
      const data = await response.json();
      setRules(data);
    } catch (error) {
      console.error("Ошибка загрузки правил:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRules();
  }, []);

  const toggleRule = async (ruleId: number) => {
    setRules(
      rules.map((r) => (r.id === ruleId ? { ...r, active: !r.active } : r)),
    );
    try {
      await fetch(`http://127.0.0.1:8000/api/core/rules/${ruleId}/toggle`, {
        method: "POST",
      });
    } catch (error) {
      fetchRules();
    }
  };

  // Функция создания нового правила
  const handleCreateRule = async () => {
    if (!newRule.name || !newRule.condition) return;

    setIsSaving(true);
    try {
      await fetch("http://127.0.0.1:8000/api/core/rules/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRule),
      });
      setIsModalOpen(false);
      setNewRule({ name: "", condition: "", severity: "WARNING" }); // очищаем форму
      fetchRules(); // обновляем список
    } catch (error) {
      console.error("Ошибка создания правила:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="relative space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wider text-white font-orbitron">
            <ShieldAlert className="w-6 h-6 text-accent-blue" />
            Detection Rules
          </h1>
          <p className="mt-1 font-mono text-sm text-text-secondary">
            Configure logic for automated incident creation
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={fetchRules}
            className="p-2 transition-colors border border-transparent rounded-lg text-text-secondary hover:text-accent-blue hover:border-border-glass"
          >
            <RefreshCw
              className={`w-5 h-5 ${isLoading ? "animate-spin text-accent-blue" : ""}`}
            />
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-accent-blue text-bg-deep px-4 py-2 rounded-lg font-bold hover:brightness-110 transition-all shadow-[0_0_15px_rgba(0,212,255,0.3)]"
          >
            <Plus className="w-5 h-5" /> NEW RULE
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2 xl:grid-cols-3">
        {isLoading && rules.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 font-mono col-span-full text-text-secondary">
            <RefreshCw className="w-8 h-8 mb-4 opacity-50 animate-spin" />
            Загрузка политик безопасности...
          </div>
        ) : rules.length === 0 ? (
          <div className="py-10 font-mono text-center col-span-full text-text-secondary">
            Правила не настроены. Создайте новое правило.
          </div>
        ) : (
          rules.map((rule) => (
            <div
              key={rule.id}
              className={`p-6 bg-bg-surface border rounded-xl transition-all ${rule.active ? "border-border-glass shadow-[0_4px_20px_rgba(0,0,0,0.2)]" : "border-dashed border-border-glass/50 opacity-60"}`}
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded border uppercase tracking-wider ${
                    rule.severity === "CRITICAL"
                      ? "border-accent-red text-accent-red bg-accent-red/10"
                      : "border-accent-orange text-accent-orange bg-accent-orange/10"
                  }`}
                >
                  {rule.severity}
                </span>
                <button className="p-1 transition-colors rounded text-text-secondary hover:text-white hover:bg-bg-deep">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
              <h3 className="mb-3 text-lg font-bold text-white">{rule.name}</h3>
              <div className="p-3 mb-6 border rounded-lg bg-bg-deep border-border-glass/50">
                <code className="font-mono text-sm text-accent-cyan">
                  <span className="text-accent-orange">if</span> (
                  {rule.condition}) {"{"}
                  <br />
                  &nbsp;&nbsp;trigger_alert()
                  <br />
                  {"}"}
                </code>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border-glass/50">
                <div
                  className="flex items-center gap-2 cursor-pointer group"
                  onClick={() => toggleRule(rule.id)}
                >
                  <Toggle
                    className={`w-8 h-8 transition-colors ${rule.active ? "text-accent-green group-hover:text-accent-green/80" : "text-text-secondary group-hover:text-white"}`}
                  />
                  <span className="font-mono text-xs uppercase transition-colors select-none text-text-secondary group-hover:text-white">
                    {rule.active ? "Active" : "Disabled"}
                  </span>
                </div>
                <button className="p-2 transition-all rounded text-accent-blue hover:bg-accent-blue/10">
                  <Play className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* МОДАЛЬНОЕ ОКНО СОЗДАНИЯ ПРАВИЛА */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-bg-surface border border-border-glass rounded-xl w-full max-w-md shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between p-4 border-b border-border-glass">
              <h2 className="text-lg font-bold text-white font-orbitron">
                Create Detection Rule
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="transition-colors text-text-secondary hover:text-accent-red"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block mb-1 text-xs uppercase text-text-secondary">
                  Rule Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Extreme CPU Load"
                  value={newRule.name}
                  onChange={(e) =>
                    setNewRule({ ...newRule, name: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm text-white border rounded-lg bg-bg-deep border-border-glass focus:outline-none focus:border-accent-blue"
                />
              </div>

              <div>
                <label className="block mb-1 text-xs uppercase text-text-secondary">
                  Condition (Python syntax)
                </label>
                <input
                  type="text"
                  placeholder="e.g., cpu_usage > 95"
                  value={newRule.condition}
                  onChange={(e) =>
                    setNewRule({ ...newRule, condition: e.target.value })
                  }
                  className="w-full px-3 py-2 font-mono text-sm border rounded-lg bg-bg-deep border-border-glass text-accent-cyan focus:outline-none focus:border-accent-blue"
                />
                <p className="text-[10px] text-text-secondary mt-1">
                  Available variables: cpu_usage, ram_usage
                </p>
              </div>

              <div>
                <label className="block mb-1 text-xs uppercase text-text-secondary">
                  Severity
                </label>
                <select
                  value={newRule.severity}
                  onChange={(e) =>
                    setNewRule({ ...newRule, severity: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm text-white border rounded-lg appearance-none bg-bg-deep border-border-glass focus:outline-none focus:border-accent-blue"
                >
                  <option value="CRITICAL">CRITICAL</option>
                  <option value="WARNING">WARNING</option>
                  <option value="INFO">INFO</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-4 border-t border-border-glass bg-bg-deep/50 rounded-b-xl">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm transition-colors rounded-lg text-text-secondary hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateRule}
                disabled={isSaving || !newRule.name || !newRule.condition}
                className="flex items-center gap-2 px-4 py-2 text-sm font-bold transition-all rounded-lg bg-accent-blue text-bg-deep hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                Save Rule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
