import { Button } from "../ui/button";

const navItems = [
  { label: "Dashboard", active: false },
  { label: "Editor", active: true },
  { label: "Mixer", active: false },
  { label: "Settings", active: false }
];

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 flex-col border-r border-panelBorder bg-surface">
      <div className="border-b border-panelBorder p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          VocalSynth Studio
        </p>
        <h1 className="mt-2 text-lg font-semibold">프로젝트 UI</h1>
      </div>
      <nav className="flex flex-1 flex-col gap-2 p-4">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant={item.active ? "secondary" : "ghost"}
            className="w-full justify-start"
          >
            {item.label}
          </Button>
        ))}
      </nav>
      <div className="border-t border-panelBorder p-4 text-xs text-slate-500">
        상태: 오디오 엔진 미연결
      </div>
    </aside>
  );
}
