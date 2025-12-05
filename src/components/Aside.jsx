export default function Aside() {
  return (
    <aside
      className="bg-dark text-white p-3 d-none d-md-flex flex-column"
      style={{
        width: "200px",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 20
      }}
    >
      <img
        src="/assets/logos/music.svg"
        alt="Logo"
        style={{ width: "100px" }}
        className="mb-4"
      />

      <input
        type="text"
        placeholder="🔍 Cerca"
        className="form-control form-control-sm mb-4"
      />

      <ul className="list-unstyled">
        <li className="d-flex align-items-center mb-3 gap-2">
          <i className="bi bi-house fs-5"></i>
          <span>Home</span>
        </li>

        <li className="d-flex align-items-center mb-3 gap-2">
          <i className="bi bi-grid fs-5"></i>
          <span>Novità</span>
        </li>

        <li className="d-flex align-items-center mb-3 gap-2">
          <i className="bi bi-broadcast fs-5"></i>
          <span>Radio</span>
        </li>
      </ul>
    </aside>
  );
}


 