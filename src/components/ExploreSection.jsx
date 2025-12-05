export default function ExploreSection() {
  return (
    <div className="mt-5">
      <h4 className="text-white mb-4">Altro da esplorare <i className="bi bi-chevron-right"></i></h4>

      {/* MOBILE → 1 colonna  
          DESKTOP → 3 colonne × 3 righe */}
      <div className="row row-cols-1 row-cols-lg-3 g-3">

        {/* 1 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Esplora per genere</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 2 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Worldwide</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 3 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Video musicali</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 4 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Decenni</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 5 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Classifiche</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 6 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Nuovi artisti</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 7 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Attività e stati d’animo</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 8 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Audio spaziale</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

        {/* 9 */}
        <div className="col">
          <div className="p-4 rounded-4 bg-dark" style={{ backgroundColor: "#1f1f1f" }}>
            <span className="text-danger fw-semibold">Hit del passato</span>
            <i className="bi bi-chevron-right float-end text-danger"></i>
          </div>
        </div>

      </div>
    </div>
  );
}
