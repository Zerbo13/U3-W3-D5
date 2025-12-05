export default function Topbar() {
  return (
    <div
      className="d-flex align-items-center justify-content-between px-3 bg-dark"
      style={{
        height: "70px",
        top: 0,
        left: "250px",
        right: 0,
        zIndex: 15
      }}
    >
      <div className="d-flex align-items-center gap-3 text-secondary mx-2">
        <i className="bi bi-shuffle fs-6"></i>
        <i className="bi bi-skip-backward-fill fs-6"></i>
        <i className="bi bi-play-fill fs-2"></i>
        <i className="bi bi-skip-forward-fill fs-6"></i>
        <i className="bi bi-arrow-repeat fs-6"></i>
      </div>

      <div className="text-center bg-secondary py-2" style={{width:"400px"}}>
        <img src="/assets/logos/apple.svg" alt="logo" style={{ height: "24px" }} />
      </div>

      <div className="d-flex align-items-center gap-3">
        <i className="bi bi-volume-up-fill fs-5"></i>
        <input type="range" className="form-range" style={{ width: "120px" }} />
        <button className="btn btn-danger"><i class="bi bi-person-fill"></i> Accedi</button>
      </div>
    </div>
  );
}
