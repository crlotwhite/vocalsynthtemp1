import { Sidebar } from "@/components/common/sidebar";
import { Topbar } from "@/components/common/topbar";
import { InspectorPanel } from "@/components/editor/inspector-panel";
import { ParameterLane } from "@/components/editor/parameter-lane";
import { PianoRoll } from "@/components/editor/piano-roll";
import { TrackList } from "@/components/editor/track-list";
import { TransportBar } from "@/components/editor/transport-bar";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-panel text-slate-100">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <TransportBar />
        <div className="flex flex-1 overflow-hidden">
          <TrackList />
          <PianoRoll />
          <InspectorPanel />
        </div>
        <ParameterLane />
      </div>
    </div>
  );
}
