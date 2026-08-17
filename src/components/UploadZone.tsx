import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useNavigate } from "react-router-dom";
import { useVideo } from "../context/VideoContext";

export default function UploadZone() {
  const navigate = useNavigate();
  const { setVideo } = useVideo();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setVideo(acceptedFiles[0]);

        // Go to the AI Wizard after upload
        navigate("/wizard");
      }
    },
    [setVideo, navigate]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "video/*": [],
    },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      style={{
        border: "2px dashed #555",
        borderRadius: "16px",
        padding: "60px",
        textAlign: "center",
        cursor: "pointer",
        background: isDragActive ? "#1c1c1c" : "#111",
        color: "white",
        transition: "0.3s",
      }}
    >
      <input {...getInputProps()} />

      <h2>📁 Upload Your Video</h2>

      <p>
        {isDragActive
          ? "Drop your video here..."
          : "Drag & Drop a video here or click to browse"}
      </p>
    </div>
  );
}