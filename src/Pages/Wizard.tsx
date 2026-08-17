import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OptionCard from "../components/wizard/OptionCard";

const steps = [
  {
    title: "What do you want to create?",
    options: [
      "📱 Instagram Reel",
      "🎥 YouTube Short",
      "🎵 TikTok",
      "🎮 Gaming Montage",
      "🎬 Cinematic Edit",
      "🎙️ Podcast Clip",
    ],
  },
  {
    title: "How long should the final video be?",
    options: [
      "15 Seconds",
      "30 Seconds",
      "60 Seconds",
      "Auto",
    ],
  },
  {
    title: "Generate subtitles?",
    options: [
      "Always",
      "Never",
      "AI Decide",
    ],
  },
  {
    title: "Choose music style",
    options: [
      "Trending",
      "Cinematic",
      "Emotional",
      "No Music",
    ],
  },
  {
    title: "AI Enhancement",
    options: [
      "Maximum Quality",
      "Fast Export",
      "Balanced",
    ],
  },
];

export default function Wizard() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState("");

  const current = steps[step];

  function handleContinue() {
    if (!selected) return;

    if (step < steps.length - 1) {
      setStep(step + 1);
      setSelected("");
    } else {
      navigate("/processing");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#090909",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <div
        style={{
          width: "700px",
          background: "#111",
          borderRadius: "20px",
          padding: "40px",
        }}
      >
        <p style={{ color: "#888" }}>
          Step {step + 1} of {steps.length}
        </p>

        <h1 style={{ marginBottom: "15px" }}>
          🤖 AI Editing Assistant
        </h1>

        <h2>{current.title}</h2>

        {current.options.map((item) => (
          <OptionCard
            key={item}
            title={item}
            selected={selected === item}
            onClick={() => setSelected(item)}
          />
        ))}

        <button
          disabled={!selected}
          onClick={handleContinue}
          style={{
            width: "100%",
            marginTop: "30px",
            padding: "18px",
            borderRadius: "12px",
            border: "none",
            cursor: selected ? "pointer" : "not-allowed",
            background: selected ? "white" : "#444",
            color: selected ? "black" : "#888",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          {step === steps.length - 1
            ? "Generate Video ✨"
            : "Continue →"}
        </button>
      </div>
    </div>
  );
}