export default function Topbar() {
  return (
    <div
      className="d-flex align-items-center justify-content-between px-3 bg-dark"
      style={{
        height: "70px",
        position: "fixed",
        top: 0,
        left: "200px",
        right: 0,
        zIndex: 10
      }}
    >
   <div class="d-flex align-items-center gap-3">
  <i class="bi bi-shuffle fs-6"></i>
  <i class="bi bi-skip-backward-fill fs-6"></i>
  <i class="bi bi-play-fill fs-2"></i>
  <i class="bi bi-skip-forward-fill fs-6"></i>
  <i class="bi bi-arrow-repeat fs-6"></i>
</div>


      <div className="bg-secondary text-center" style={{width:"400px"}}>
        <img src="../public/assets/logos/apple.svg" alt="logo" />
      </div>

      <div class="d-flex align-items-center gap-3">
  <i class="bi bi-volume-up-fill fs-5"></i>
  {/*<input type="range" class="form-range" style="width: 120px" />*/}
</div>

      
      <div className="d-flex align-items-center gap-2"></div>
      <button className="btn btn-danger">Accedi</button>
    </div>
  );
}


