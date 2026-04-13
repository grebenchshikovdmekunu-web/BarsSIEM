import { NavLink } from "react-router-dom";
import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  Globe,
  Terminal,
  ShieldAlert,
  Server,
  Settings,
} from "lucide-react";
import { useUiStore } from "@/store/uiStore";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/incidents", label: "Incidents", icon: AlertTriangle },
  { path: "/threat-map", label: "Threat Map", icon: Globe },
  { path: "/logs", label: "Log Explorer", icon: Terminal },
  { path: "/rules", label: "Rule Builder", icon: ShieldAlert },
  { path: "/assets", label: "Assets", icon: Server },
  { path: "/settings", label: "Settings", icon: Settings },
];

export const Sidebar = () => {
  const isSidebarOpen = useUiStore((state) => state.isSidebarOpen);

  return (
    <aside
      className={`${isSidebarOpen ? "w-[240px]" : "w-[64px]"} bg-bg-glass backdrop-blur-md border-r border-border-glass h-screen flex flex-col transition-all duration-300 z-20`}
    >
      <div className="h-[60px] flex items-center justify-center border-b border-border-glass">
        <Shield className="w-8 h-8 text-accent-blue drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]" />
        {isSidebarOpen && (
          <span className="ml-3 font-orbitron font-bold text-xl tracking-wider text-text-primary">
            SIEM
          </span>
        )}
      </div>

      <nav className="flex-1 py-6 px-3 flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
              ${
                isActive
                  ? "bg-bg-surface border-l-2 border-accent-blue text-accent-blue shadow-[inset_0_0_20px_rgba(0,212,255,0.05)]"
                  : "text-text-secondary hover:bg-bg-surface hover:text-text-primary"
              }
            `}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {isSidebarOpen && (
              <span className="text-sm font-medium">{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
