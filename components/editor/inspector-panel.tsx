import { Card } from "../ui/card";

export function InspectorPanel() {
  return (
    <aside className="flex h-full w-72 flex-col border-l border-panelBorder bg-panel">
      <div className="border-b border-panelBorder p-4">
        <h3 className="text-sm font-semibold">Inspector</h3>
        <p className="text-xs text-slate-500">Note & Voice Settings</p>
      </div>
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 scrollbar-thin">
        <Card className="space-y-3">
          <div>
            <p className="text-xs text-slate-500">Selected Note</p>
            <p className="text-sm font-semibold">A4 · 1/8</p>
          </div>
          <div className="text-xs text-slate-400">
            Lyric: “na” · Phoneme: /n a/
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
            <span>Velocity 88</span>
            <span>Portamento 14</span>
            <span>Pitch Drift 6</span>
            <span>Brightness +2</span>
          </div>
        </Card>
        <Card className="space-y-3">
          <div>
            <p className="text-xs text-slate-500">Voice Model</p>
            <p className="text-sm font-semibold">MIRA · Bright Pop</p>
          </div>
          <div className="text-xs text-slate-400">
            Style Blend: 65% · Emotion: Hopeful
          </div>
          <div className="text-xs text-slate-400">
            Breathiness: 12% · Tension: 45%
          </div>
        </Card>
        <Card className="space-y-3">
          <p className="text-sm font-semibold">FX Chain (Placeholder)</p>
          <div className="text-xs text-slate-400">
            De-esser → Chorus → Hall Reverb
          </div>
        </Card>
      </div>
      <div className="border-t border-panelBorder p-4 text-xs text-slate-500">
        Rendering engine offline
      </div>
    </aside>
  );
}
