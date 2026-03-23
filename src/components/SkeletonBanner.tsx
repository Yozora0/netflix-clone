export default function SkeletonBanner() {
  return (
    <div style={{ position: "relative", height: "85vh", overflow: "hidden" }}>
      <div className="skeleton" style={{ width: "100%", height: "100%" }} />
      <div
        style={{
          position: "absolute",
          bottom: "30%",
          left: "4%",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div
          className="skeleton"
          style={{ width: "400px", height: "56px", borderRadius: "4px" }}
        />
        <div
          className="skeleton"
          style={{ width: "500px", height: "16px", borderRadius: "4px" }}
        />
        <div
          className="skeleton"
          style={{ width: "420px", height: "16px", borderRadius: "4px" }}
        />
        <div
          className="skeleton"
          style={{ width: "340px", height: "16px", borderRadius: "4px" }}
        />
        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
          <div
            className="skeleton"
            style={{ width: "140px", height: "48px", borderRadius: "4px" }}
          />
          <div
            className="skeleton"
            style={{ width: "140px", height: "48px", borderRadius: "4px" }}
          />
        </div>
      </div>
    </div>
  );
}
