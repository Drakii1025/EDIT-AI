import { useEffect, useState } from "react";
import { useVideo } from "../../context/VideoContext";

export default function VideoPreview() {
  const {
    video,
    videoRef,
    setCurrentTime,
    setDuration,
    setTrimStart,
    setTrimEnd,
  } = useVideo();

  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    if (!video) {
      setVideoUrl("");
      return;
    }

    const url = URL.createObjectURL(video);
    setVideoUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [video]);

  if (!video) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#888",
          background: "#111",
        }}
      >
        No video selected.
      </div>
    );
  }

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#111",
        padding: "20px",
      }}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        controls
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          borderRadius: "12px",
        }}
        onLoadedMetadata={() => {
          if (!videoRef.current) return;

          const videoDuration = videoRef.current.duration;

          setDuration(videoDuration);
          setTrimStart(0);
          setTrimEnd(videoDuration);
        }}
        onTimeUpdate={() => {
          if (!videoRef.current) return;

          setCurrentTime(videoRef.current.currentTime);
        }}
      />
    </div>
  );
}