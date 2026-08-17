type Props = {
  fileName: string;
  left: number;
  width: number;

  onLeftHandleMouseDown: (
    e: React.MouseEvent<HTMLDivElement>
  ) => void;

  onRightHandleMouseDown: (
    e: React.MouseEvent<HTMLDivElement>
  ) => void;
};

export default function TimelineClip({
  fileName,
  left,
  width,
  onLeftHandleMouseDown,
  onRightHandleMouseDown,
}: Props) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${left}%`,
        width: `${width}%`,
        height: "58px",
        borderRadius: "10px",
        background: "linear-gradient(90deg,#3b82f6,#2563eb)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontWeight: "bold",
        boxShadow: "0 0 20px rgba(59,130,246,.4)",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* Left Trim Handle */}
      <div
        onMouseDown={onLeftHandleMouseDown}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "12px",
          height: "100%",
          background: "#ffffff",
          cursor: "ew-resize",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#2563eb",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        ◀
      </div>

      {/* File Name */}
      <div
        style={{
          padding: "0 24px",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          width: "100%",
          textAlign: "center",
        }}
      >
        🎬 {fileName}
      </div>

      {/* Right Trim Handle */}
      <div
        onMouseDown={onRightHandleMouseDown}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "12px",
          height: "100%",
          background: "#ffffff",
          cursor: "ew-resize",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#2563eb",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        ▶
      </div>
    </div>
  );
}