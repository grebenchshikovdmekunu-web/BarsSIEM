import { createBrowserRouter, Navigate } from "react-router-dom";

// Импорт Лэйаута
import { AppShell } from "@/shared/components/layout/AppShell";

// Импорт всех страниц
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";
import { ThreatMapPage } from "@/features/threat-map/pages/ThreatMapPage";
import { IncidentsPage } from "@/features/incidents/pages/IncidentsPage";
import { LogExplorerPage } from "@/features/logs/pages/LogExplorerPage";
import { RuleBuilderPage } from "@/features/rules/pages/RuleBuilderPage";
import { AssetsPage } from "@/features/assets/pages/AssetsPage";
import { SettingsPage } from "@/features/settings/pages/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <AppShell />,
    children: [
      // Перенаправление с корневого пути на дашборд
      { path: "/", element: <Navigate to="/dashboard" replace /> },

      // Боевые модули
      { path: "dashboard", element: <DashboardPage /> },
      { path: "threat-map", element: <ThreatMapPage /> },
      { path: "incidents", element: <IncidentsPage /> },
      { path: "logs", element: <LogExplorerPage /> },
      { path: "rules", element: <RuleBuilderPage /> },
      { path: "assets", element: <AssetsPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
  {
    // Если ввели несуществующий адрес - кидаем на страницу входа
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);
