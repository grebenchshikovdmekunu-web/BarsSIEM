import { useState } from "react";
import { Shield, Lock, Mail, ArrowRight, Activity } from "lucide-react";
import { GlassCard } from "@/shared/components/ui/GlassCard";

export const LoginPage = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState("admin@siem.local");
  const [password, setPassword] = useState("root");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const formData = new URLSearchParams();
      // FastAPI OAuth2 всегда ищет поле 'username', даже если мы входим по почте
      formData.append("username", email);
      formData.append("password", password);

      const response = await fetch("http://127.0.0.1:8000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Ошибка аутентификации");
      }

      // Сначала сохраняем токен
      localStorage.setItem("siem_token", data.access_token);

      // Затем переходим в приложение
      onLogin();
    } catch (err: any) {
      setError(
        err.message === "Failed to fetch"
          ? "Сервер бэкенда не запущен"
          : err.message,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-bg-deep">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-blue/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-accent-cyan/10 blur-[100px] rounded-full pointer-events-none" />

      <GlassCard className="relative z-10 w-full max-w-md p-8 border-t-2 border-t-accent-blue/50">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-bg-surface border border-border-glass rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,212,255,0.2)]">
            <Shield className="w-8 h-8 text-accent-blue" />
          </div>
          <h1 className="text-2xl font-bold tracking-wider font-orbitron text-text-primary">
            SIEM <span className="text-accent-cyan">CORE</span>
          </h1>
          <p className="flex items-center gap-2 mt-2 text-sm text-text-secondary">
            <Activity className="w-4 h-4 text-accent-green" /> System
            Operational
          </p>
        </div>

        {error && (
          <div className="p-3 mb-4 text-sm text-center border rounded bg-accent-red/10 border-accent-red/30 text-accent-red animate-shake">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-medium tracking-wider uppercase text-text-secondary">
              Operator Email
            </label>
            <div className="relative">
              <Mail className="absolute w-5 h-5 -translate-y-1/2 left-3 top-1/2 text-text-secondary" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-3 pl-10 pr-4 transition-all border rounded-lg bg-bg-surface border-border-glass text-text-primary focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30"
                placeholder="admin@siem.local"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium tracking-wider uppercase text-text-secondary">
              Access Code
            </label>
            <div className="relative">
              <Lock className="absolute w-5 h-5 -translate-y-1/2 left-3 top-1/2 text-text-secondary" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full py-3 pl-10 pr-4 font-mono transition-all border rounded-lg bg-bg-surface border-border-glass text-text-primary focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center w-full gap-2 px-4 py-3 mt-4 font-bold transition-all rounded-lg bg-accent-blue hover:brightness-110 text-bg-deep disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(0,212,255,0.3)]"
          >
            {isLoading ? "AUTHENTICATING..." : "INITIALIZE SESSION"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </GlassCard>
    </div>
  );
};
