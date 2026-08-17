import EditorHeader from "../components/editor/EditorHeader";
import Sidebar from "../components/editor/Sidebar";
import VideoPreview from "../components/editor/VideoPreview";
import Timeline from "../components/editor/Timeline";
import Properties from "../components/editor/Properties";

export default function Editor() {
  return (
    <div
      style={{
        background: "#090909",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <EditorHeader />

      <div
        style={{
          flex: 1,
          display: "flex",
        }}
      >
        <Sidebar />

        <VideoPreview />

        <Properties />
      </div>

      <Timeline />
    </div>
  );
}