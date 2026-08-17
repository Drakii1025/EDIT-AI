type Props = {
  duration: number;
};

export default function TimeRuler({ duration }: Props) {
  const markers = [];

  const count = 10;

  for (let i = 0; i <= count; i++) {
    const seconds = (duration / count) * i;

    markers.push(
      <div
        key={i}
        style={{
          flex: 1,
          textAlign: "center",
          color: "#888",
          fontSize: "12px",
        }}
      >
        {seconds.toFixed(1)}s
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        marginBottom: "10px",
      }}
    >
      {markers}
    </div>
  );
}