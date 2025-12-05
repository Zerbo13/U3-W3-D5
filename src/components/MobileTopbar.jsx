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
        <span style={{ fontSize: "1.2rem", fontWeight: "600" }}> Music</span>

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
          <ul className="list-unstyled">
            <li className="mb-3">Home</li>
            <li className="mb-3">Novità</li>
            <li className="mb-3">Radio</li>
            <li className="mb-3">Playlist</li>
          </ul>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
