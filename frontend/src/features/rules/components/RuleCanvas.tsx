import { GlassCard } from "@/shared/components/ui/GlassCard";
import { ArrowDown, Plus } from "lucide-react";

export const RuleCanvas = () => {
  return (
    <div className="h-full flex flex-col items-center justify-start pt-10 overflow-y-auto custom-scrollbar relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      <div className="w-full max-w-lg z-10 space-y-4 flex flex-col items-center pb-20">
        {/* Condition Block 1 */}
        <GlassCard className="w-full border-l-4 border-l-accent-blue shadow-lg">
          <div className="flex justify-between text-xs text-text-secondary uppercase mb-3">
            <span>Condition</span>
            <span className="text-accent-red cursor-pointer hover:underline">
              Delete
            </span>
          </div>
          <div className="flex gap-2">
            <select className="bg-bg-deep border border-border-glass text-text-primary text-sm rounded p-2 flex-1 focus:outline-none focus:border-accent-blue">
              <option>Event.Type</option>
              <option>Source.IP</option>
            </select>
            <select className="bg-bg-deep border border-border-glass text-text-primary text-sm rounded p-2 w-24 focus:outline-none">
              <option>==</option>
              <option>!=</option>
              <option>Contains</option>
            </select>
            <input
              type="text"
              value="Failed Login"
              readOnly
              className="bg-bg-deep border border-border-glass text-text-primary text-sm rounded p-2 flex-1 focus:outline-none"
            />
          </div>
        </GlassCard>

        <ArrowDown className="text-text-secondary w-5 h-5" />

        {/* Condition Block 2 */}
        <GlassCard className="w-full border-l-4 border-l-accent-orange shadow-lg">
          <div className="flex justify-between text-xs text-text-secondary uppercase mb-3">
            <span>Time Window</span>
            <span className="text-accent-red cursor-pointer hover:underline">
              Delete
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-text-primary">
              Trigger if count &gt;
            </span>
            <input
              type="number"
              value={5}
              readOnly
              className="bg-bg-deep border border-border-glass text-text-primary text-sm rounded p-2 w-16 text-center focus:outline-none"
            />
            <span className="text-sm text-text-primary">in</span>
            <input
              type="number"
              value={1}
              readOnly
              className="bg-bg-deep border border-border-glass text-text-primary text-sm rounded p-2 w-16 text-center focus:outline-none"
            />
            <select className="bg-bg-deep border border-border-glass text-text-primary text-sm rounded p-2 focus:outline-none">
              <option>Minutes</option>
              <option>Hours</option>
            </select>
          </div>
        </GlassCard>

        <ArrowDown className="text-accent-red w-5 h-5" />

        {/* Action Block */}
        <GlassCard className="w-full border-accent-red/50 bg-accent-red/5 shadow-[0_0_15px_rgba(255,45,85,0.1)]">
          <div className="text-xs text-accent-red uppercase font-bold mb-3 tracking-wider">
            Action: Create Incident
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-primary">Assign Severity</span>
              <span className="px-2 py-1 text-[10px] font-bold rounded bg-accent-orange/20 text-accent-orange border border-accent-orange">
                HIGH
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-primary">Auto-Response</span>
              <select className="bg-bg-deep border border-border-glass text-accent-cyan text-sm rounded p-1.5 focus:outline-none">
                <option>None (Alert Only)</option>
                <option>Isolate Host</option>
                <option>Block IP at Firewall</option>
              </select>
            </div>
          </div>
        </GlassCard>

        <button className="mt-4 px-6 py-2 bg-bg-surface border border-border-glass rounded text-text-secondary hover:text-text-primary hover:border-accent-blue transition-colors text-sm font-medium flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Condition
        </button>
      </div>
    </div>
  );
};
