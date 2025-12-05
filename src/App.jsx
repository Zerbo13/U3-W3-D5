import 'bootstrap/dist/css/bootstrap.min.css';
import Aside from "./components/Aside";
import Topbar from "./components/Topbar";
import MobileTopbar from "./components/MobileTopbar";
import PlaylistSection from "./components/PlaylistSection";
import DeezerSection from "./components/DeezerSection";
import Footer from "./components/Footer";
import MiniPlayer from "./components/MiniPlayer";

export default function App() {
  return (
    <div className="d-flex bg-black text-white" style={{ height: "100vh" }}>

      {/* ASIDE SOLO DESKTOP */}
      <div className="d-none d-md-flex">
        <Aside />
      </div>

      {/* COLONNA PRINCIPALE */}
      <div className="d-flex flex-column flex-grow-1">

        {/* TOPBAR DESKTOP (fissa in alto) */}
        <div className="d-none d-md-block">
          <Topbar />
        </div>

        {/* TOPBAR MOBILE */}
        <div className="d-md-none">
          <MobileTopbar />
        </div>

        {/* CONTENUTO SCORRIBILE */}
        <main
          className="flex-grow-1 overflow-auto p-3"
          style={{
            paddingTop: "70px",     // spazio per topbar desktop
            paddingBottom: "90px",  // spazio per mini player mobile
          }}
        >
          <PlaylistSection />
          <DeezerSection />
        </main>

        {/* FOOTER */}
        <Footer />

        {/* MINI PLAYER SOLO MOBILE */}
        <div className="d-md-none">
          <MiniPlayer />
        </div>

      </div>
    </div>
  );
}
