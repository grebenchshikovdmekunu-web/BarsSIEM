import { Search, Bell, User } from "lucide-react";
import { LanguageSwitcher } from "@/features/auth/components/LanguageSwitcher";

export const TopHeader = () => {
  return (
    <header className="h-[60px] w-full bg-bg-glass backdrop-blur-md border-b border-border-glass flex items-center justify-between px-6 z-10 sticky top-0">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search logs, alerts, assets..."
            className="w-full bg-bg-surface border border-border-glass rounded-lg py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-blue focus:shadow-[0_0_10px_rgba(0,212,255,0.2)] transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="font-mono text-text-secondary text-sm tabular-nums">
          UTC {new Date().toISOString().substring(11, 16)}
        </div>

        <LanguageSwitcher />

        <button className="relative text-text-secondary hover:text-text-primary transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-red rounded-full animate-pulse shadow-[0_0_8px_var(--accent-red)]"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-border-glass pl-6 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-bg-surface border border-accent-blue flex items-center justify-center">
            <User className="w-4 h-4 text-accent-blue" />
          </div>
          <div className="flex flex-col text-xs">
            <span className="font-bold text-text-primary">ZMP Admin</span>
            <span className="text-text-secondary">Director</span>
          </div>
        </div>
      </div>
    </header>
  );
};
