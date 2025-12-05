import { useState } from "react";
import { Offcanvas } from "react-bootstrap";

export default function MobileTopbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOPBAR MOBILE */}
      <div className="d-flex d-md-none align-items-center justify-content-between px-3 py-2 border-bottom bg-dark">

        {/* MENU HAMBURGER */}
        <button className="btn text-white" onClick={() => setOpen(true)}>
          <i className="bi bi-list" style={{ fontSize: "1.6rem" }}></i>
        </button>

        {/* LOGO */}
        <img src="../public/assets/logos/music.svg" alt="logo" />

        {/* LINK ACCEDI */}
        <button className="btn text-danger fw-semibold">Accedi</button>
      </div>

      {/* MENU LATERALE MOBILE */}
      <Offcanvas
        show={open}
        onHide={() => setOpen(false)}
        placement="start"
        className="bg-dark text-white"
      >
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <input type="text" placeholder="🔍 Cerca" className="form-control form-control-sm" style={{width:"150px"}} />


          {/*ICON  */}
      <ul className="list-unstyled mt-3">
  <li className="d-flex align-items-center mb-1 gap-2">
    <i className="bi bi-house fs-5"></i>
    <span>Home</span>
  </li>

  <li className="d-flex align-items-center mb-1 gap-2">
    <i className="bi bi-grid fs-5"></i>
    <span>Novità</span>
  </li>

  <li className="d-flex align-items-center mb-1 gap-2">
    <i className="bi bi-broadcast fs-5"></i>
    <span>Radio</span>
  </li>
</ul>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
