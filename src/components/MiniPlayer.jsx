export default function MiniPlayer() {
  return (
    <div
      className="d-flex justify-content-between align-items-center px-3"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: "70px",
        background: "#222",
        zIndex: 15,
      }}
    >
      <div>🎵 Song</div>

      <div className="d-flex align-items-center gap-2">
        <button className="btn btn-light btn-sm">⏮</button>
        <button className="btn btn-light btn-sm">⏯</button>
        <button className="btn btn-light btn-sm">⏭</button>
      </div>
    </div>
  );
}
