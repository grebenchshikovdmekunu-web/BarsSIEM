import { X, Copy, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/shared/components/ui/GlassCard";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AddAgentModal = ({ isOpen, onClose }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg-deep/80 backdrop-blur-sm">
      <GlassCard className="w-[600px] max-h-[90vh] overflow-y-auto custom-scrollbar flex flex-col p-0 border-accent-blue shadow-[0_0_30px_rgba(0,212,255,0.1)]">
        <div className="p-6 border-b border-border-glass flex justify-between items-center bg-bg-surface/80">
          <h2 className="text-xl font-orbitron font-bold text-text-primary">
            Deploy New Agent
          </h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Step 1 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-accent-blue text-bg-deep flex items-center justify-center text-xs font-bold">
                1
              </span>
              <h3 className="font-bold text-text-primary">Asset Information</h3>
            </div>
            <div className="space-y-4 pl-8">
              <div>
                <label className="block text-xs text-text-secondary uppercase mb-1">
                  Asset Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Web-Server-01"
                  className="w-full bg-bg-deep border border-border-glass rounded p-2 text-sm text-text-primary focus:outline-none focus:border-accent-blue"
                />
              </div>
              <div>
                <label className="block text-xs text-text-secondary uppercase mb-1">
                  Operating System
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-text-primary">
                    <input
                      type="radio"
                      name="os"
                      defaultChecked
                      className="accent-accent-blue"
                    />{" "}
                    Linux
                  </label>
                  <label className="flex items-center gap-2 text-sm text-text-primary">
                    <input
                      type="radio"
                      name="os"
                      className="accent-accent-blue"
                    />{" "}
                    Windows
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="opacity-50 pointer-events-none">
            {" "}
            {/* Визуальная эмуляция следующих шагов */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full border border-text-secondary text-text-secondary flex items-center justify-center text-xs font-bold">
                2
              </span>
              <h3 className="font-bold text-text-primary">Install Command</h3>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border-glass bg-bg-surface/50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary"
          >
            Cancel
          </button>
          <button className="px-6 py-2 text-sm font-bold bg-accent-blue text-bg-deep rounded hover:brightness-110 shadow-[0_0_10px_var(--accent-blue)]">
            Generate Key
          </button>
        </div>
      </GlassCard>
    </div>
  );
};
