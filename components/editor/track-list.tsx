import { Card } from "../ui/card";

const tracks = [
  {
    name: "Vox Lead",
    type: "Synth Voice",
    status: "Ready",
    color: "bg-emerald-400"
  },
  { name: "Vox Harmony", type: "Synth Voice", status: "Draft", color: "bg-cyan-400" },
  { name: "Guide Piano", type: "MIDI", status: "Muted", color: "bg-slate-500" }
];

export function TrackList() {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-panelBorder bg-panel">
      <div className="border-b border-panelBorder p-4">
        <h3 className="text-sm font-semibold">Tracks</h3>
        <p className="text-xs text-slate-500">3 active · 2 voices loaded</p>
      </div>
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4 scrollbar-thin">
        {tracks.map((track) => (
          <Card key={track.name} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${track.color}`} />
                <div>
                  <p className="text-sm font-semibold">{track.name}</p>
                  <p className="text-xs text-slate-500">{track.type}</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-800 px-2 py-1 text-[10px] text-slate-300">
                {track.status}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Vol 78</span>
              <span>Pan L12</span>
              <span>FX 2</span>
            </div>
          </Card>
        ))}
      </div>
      <div className="border-t border-panelBorder p-4 text-xs text-slate-500">
        + Add track · Import MIDI
      </div>
    </aside>
  );
}
