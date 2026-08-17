import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const tasks = [
  "Uploading video...",
  "Analyzing scenes...",
  "Detecting faces...",
  "Finding viral moments...",
  "Generating subtitles...",
  "Choosing background music...",
  "Finalizing edit...",
];

export default function Processing() {
  const [progress, setProgress] = useState(0);
  const [taskIndex, setTaskIndex] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;

        if (next >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            navigate("/editor");
          }, 500);

          return 100;
        }

        const newTask = Math.floor(next / 15);

        if (newTask < tasks.length) {
          setTaskIndex(newTask);
        }

        return next;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0b0b0b",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "650px",
        }}
      >
        <h1>🤖 EditAI is working...</h1>

        <p>{tasks[taskIndex]}</p>

        <div
          style={{
            width: "100%",
            height: "12px",
            background: "#222",
            borderRadius: "999px",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "white",
              borderRadius: "999px",
              transition: "0.1s",
            }}
          />
        </div>

        <h2 style={{ marginTop: "20px" }}>
          {progress}%
        </h2>
      </div>
    </div>
  );
}