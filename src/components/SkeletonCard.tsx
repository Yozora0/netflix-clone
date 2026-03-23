export default function SkeletonCard() {
  return (
    <div style={{ flexShrink: 0, width: "160px" }}>
      <div
        className="skeleton"
        style={{ width: "160px", aspectRatio: "2/3", borderRadius: "4px" }}
      />
    </div>
  );
}
