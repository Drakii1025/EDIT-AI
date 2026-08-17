import { useRef, useState } from "react";
import { useVideo } from "../../context/VideoContext";
import TimelineClip from "./TimelineClip";
import TimeRuler from "./TimeRuler";

export default function Timeline() {
  const {
    video,
    currentTime,
    duration,
    videoRef,
    trimStart,
    trimEnd,
    setTrimStart,
  } = useVideo();

  const timelineRef = useRef<HTMLDivElement>(null);

  const [draggingLeft, setDraggingLeft] = useState(false);

  const progress =
    duration > 0 ? (currentTime / duration) * 100 : 0;

  function handleTimelineClick(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    if (!videoRef.current || duration === 0) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const clickX = e.clientX - rect.left;

    const percent = clickX / rect.width;

    videoRef.current.currentTime = percent * duration;
  }

  function handleLeftMouseDown(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    e.stopPropagation();

    setDraggingLeft(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  }

  function handleMouseMove(e: MouseEvent) {
    if (!draggingLeft) return;
    if (!timelineRef.current) return;

    const rect = timelineRef.current.getBoundingClientRect();

    let x = e.clientX - rect.left;

    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percent = x / rect.width;

    const newTrim = percent * duration;

    if (newTrim < trimEnd - 0.1) {
      setTrimStart(newTrim);
    }
  }

  function handleMouseUp() {
    setDraggingLeft(false);

    window.removeEventListener(
      "mousemove",
      handleMouseMove
    );

    window.removeEventListener(
      "mouseup",
      handleMouseUp
    );
  }

  const clipLeft =
    duration > 0 ? (trimStart / duration) * 100 : 0;

  const clipWidth =
    duration > 0
      ? ((trimEnd - trimStart) / duration) * 100
      : 100;

  return (
    <div
      style={{
        height: "180px",
        background: "#111",
        color: "white",
        padding: "20px",
        borderTop: "1px solid #222",
      }}
    >
      <h2>Timeline</h2>

      <TimeRuler duration={duration} />

      <div
        ref={timelineRef}
        onClick={handleTimelineClick}
        style={{
          position: "relative",
          marginTop: "10px",
          height: "80px",
          background: "#222",
          borderRadius: "12px",
          cursor: "pointer",
          overflow: "hidden",
        }}
      >
        {video && (
          <TimelineClip
            fileName={video.name}
            left={clipLeft}
            width={clipWidth}
            onLeftHandleMouseDown={
              handleLeftMouseDown
            }
            onRightHandleMouseDown={() => {}}
          />
        )}

        {/* Playhead */}
        <div
          style={{
            position: "absolute",
            left: `${progress}%`,
            top: 0,
            width: "4px",
            height: "100%",
            background: "#ff3b30",
            borderRadius: "20px",
            boxShadow: "0 0 12px #ff3b30",
            pointerEvents: "none",
          }}
        />
      </div>

      <div
        style={{
          marginTop: "12px",
          display: "flex",
          justifyContent: "space-between",
          color: "#888",
          fontSize: "14px",
        }}
      >
        <span>
          Current: {currentTime.toFixed(1)}s
        </span>

        <span>
          Trim: {trimStart.toFixed(1)}s →{" "}
          {trimEnd.toFixed(1)}s
        </span>
      </div>
    </div>
  );
}