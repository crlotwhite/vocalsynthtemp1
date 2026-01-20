import { Button } from "../ui/button";

export function TransportBar() {
  return (
    <div className="flex items-center justify-between border-b border-panelBorder bg-surface px-6 py-3">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span>Tempo 128</span>
        <span>·</span>
        <span>4/4</span>
        <span>·</span>
        <span>Key C# Minor</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost">⟲</Button>
        <Button variant="secondary">⏮</Button>
        <Button>⏵ Play</Button>
        <Button variant="secondary">⏹ Stop</Button>
        <Button variant="ghost">⟲ Loop</Button>
      </div>
      <div className="text-xs text-slate-400">00:01:23 · Bar 18</div>
    </div>
  );
}
