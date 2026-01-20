import { Button } from "../ui/button";

export function Topbar() {
  return (
    <header className="flex items-center justify-between border-b border-panelBorder bg-panel px-6 py-4">
      <div>
        <p className="text-xs text-slate-500">프로젝트</p>
        <h2 className="text-lg font-semibold">Neo Seoul Ballad</h2>
        <p className="text-xs text-emerald-300">Auto-save enabled · Draft</p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="ghost">Undo</Button>
        <Button variant="ghost">Redo</Button>
        <Button variant="secondary">버전 저장</Button>
        <Button>내보내기</Button>
      </div>
    </header>
  );
}
