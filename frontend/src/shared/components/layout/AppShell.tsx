import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { TopHeader } from "./TopHeader";

export const AppShell = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-deep">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden relative">
        {/* Фоновая сетка для красоты */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <TopHeader />
        <main className="flex-1 overflow-y-auto p-6 z-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
