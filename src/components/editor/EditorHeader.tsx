export default function EditorHeader() {
  return (
    <div
      style={{
        height: "70px",
        background: "#111",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 30px",
        borderBottom: "1px solid #222",
        color: "white",
      }}
    >
      <h2>EditAI</h2>

      <button
        style={{
          padding: "10px 24px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Export
      </button>
    </div>
  );
}