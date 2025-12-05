import Form from 'react-bootstrap/Form';
export default function Aside() {
  return (
    <aside
  className="bg-dark text-white p-3 d-none d-md-flex flex-column"
  style={{ width: "250px", height: "100vh" }}
>


     <img src="../public/assets/logos/music.svg" alt="Logo" style={{width: "100px"}}className="mb-3"/>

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

    </aside>
  );
}
 