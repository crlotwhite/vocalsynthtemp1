const lanes = [
  { name: "Pitch", color: "bg-emerald-400" },
  { name: "Dynamics", color: "bg-cyan-400" },
  { name: "Breath", color: "bg-indigo-400" },
  { name: "Formant", color: "bg-purple-400" }
];

export function ParameterLane() {
  return (
    <div className="border-t border-panelBorder bg-surface px-6 py-4">
      <div className="flex items-center gap-3 text-xs text-slate-400">
        {lanes.map((lane) => (
          <span key={lane.name} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${lane.color}`} />
            {lane.name}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-12 gap-4">
        <div className="col-span-9">
          <div className="h-24 rounded-lg border border-dashed border-panelBorder bg-panel/80 p-4 text-xs text-slate-400">
            Automation curves preview (Bezier editing placeholder)
          </div>
        </div>
        <div className="col-span-3 space-y-2 text-xs text-slate-400">
          <div className="rounded-lg border border-panelBorder bg-panel p-3">
            <p className="text-slate-200">Curve Presets</p>
            <p className="mt-1">Smooth · Intense · Robotic</p>
          </div>
          <div className="rounded-lg border border-panelBorder bg-panel p-3">
            <p className="text-slate-200">Mod LFO</p>
            <p className="mt-1">Rate 1/8 · Depth 42%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
