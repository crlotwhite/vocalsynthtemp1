const notes = [
  { id: 1, label: "sa", left: "10%", width: "12%", top: "28%" },
  { id: 2, label: "ri", left: "24%", width: "9%", top: "36%" },
  { id: 3, label: "ha", left: "36%", width: "15%", top: "44%" },
  { id: 4, label: "na", left: "54%", width: "10%", top: "32%" },
  { id: 5, label: "ya", left: "66%", width: "12%", top: "40%" }
];

export function PianoRoll() {
  return (
    <div className="relative flex h-full flex-1 flex-col bg-panel">
      <div className="flex items-center justify-between border-b border-panelBorder bg-surface px-4 py-2 text-xs text-slate-400">
        <span>Grid: 1/16 · Snap On</span>
        <span>Tool: Draw · Velocity 92</span>
      </div>
      <div className="relative flex flex-1">
        <div className="flex w-16 flex-col border-r border-panelBorder bg-surfaceMuted text-[10px] text-slate-400">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={`key-${index}`}
              className="flex h-10 items-center justify-center border-b border-panelBorder"
            >
              {`C${6 - index}`}
            </div>
          ))}
        </div>
        <div className="relative flex-1 overflow-auto scrollbar-thin">
          <div className="editor-grid relative h-full min-h-[420px] min-w-[900px]">
            {notes.map((note) => (
              <div
                key={note.id}
                className="absolute flex h-8 items-center gap-2 rounded-md bg-emerald-400/80 px-2 text-xs font-semibold text-emerald-950 shadow"
                style={{ left: note.left, width: note.width, top: note.top }}
              >
                {note.label}
              </div>
            ))}
            <div className="absolute right-6 top-6 rounded-md border border-panelBorder bg-surface px-3 py-2 text-xs text-slate-400">
              Voice Engine Placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
