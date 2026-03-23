import SkeletonCard from "./SkeletonCard";

interface SkeletonRowProps {
  title: string;
}

export default function SkeletonRow({ title }: SkeletonRowProps) {
  return (
    <div style={{ marginBottom: "40px", padding: "0 4%" }}>
      <h2
        style={{
          fontSize: "20px",
          fontWeight: 600,
          marginBottom: "16px",
          color: "#e5e5e5",
        }}
      >
        {title}
      </h2>
      <div style={{ display: "flex", gap: "8px", overflow: "hidden" }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
