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
      <div>
        <img src="https://placecats.com/50/50" alt="canzone foto" className="rounded-2" />
      </div>

        <div class="d-flex align-items-center gap-3">
  <i class="bi bi-skip-backward-fill fs-6"></i>
  <i class="bi bi-play-fill fs-2"></i>
  <i class="bi bi-skip-forward-fill fs-6"></i>
</div>
    </div>
  );
}
