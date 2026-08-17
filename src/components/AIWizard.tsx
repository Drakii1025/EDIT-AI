export default function AIWizard() {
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
          width: "700px",
          background: "#111",
          padding: "40px",
          borderRadius: "20px",
        }}
      >
        <h1>✨ AI Editing Assistant</h1>

        <p>
          Tell EditAI how you want your video edited.
        </p>

        <h3>Choose Platform</h3>

        <button>Instagram</button>{" "}
        <button>YouTube</button>{" "}
        <button>TikTok</button>

        <br />
        <br />

        <button
          style={{
            padding: "14px 30px",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}