type OptionCardProps = {
  title: string;
  selected: boolean;
  onClick: () => void;
};

export default function OptionCard({
  title,
  selected,
  onClick,
}: OptionCardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "18px",
        marginTop: "15px",
        borderRadius: "12px",
        cursor: "pointer",
        transition: "0.3s",
        border: selected ? "2px solid white" : "1px solid #333",
        background: selected ? "#1d1d1d" : "#151515",
        fontSize: "18px",
        fontWeight: 500,
      }}
    >
      {title}
    </div>
  );
}