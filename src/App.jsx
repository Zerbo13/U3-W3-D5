import 'bootstrap/dist/css/bootstrap.min.css';

import Aside from "./components/Aside";
import Topbar from "./components/Topbar";
import MobileTopbar from "./components/MobileTopbar";
import PlaylistSection from "./components/PlaylistSection";
import DeezerSection from "./components/DeezerSection";
import ExploreSection from "./components/ExploreSection";
import RadioSection from "./components/RadioSection";
import Footer from "./components/Footer";
import MiniPlayer from "./components/MiniPlayer";
import './app.css';

export default function App() {
  return (
    <div className="container-fluid bg-black text-white p-0">

      {/* ROW PRINCIPALE */}
      <div className="row g-0 min-vh-100">

        {/* ASIDE - solo desktop */}
        <div className="col-md-3 col-lg-2 d-none d-md-block bg-black">
          <Aside />
        </div>

        {/* CONTENUTO */}
        <div className="col-12 col-md-9 col-lg-10 d-flex flex-column p-0">

          {/* TOPBAR DESKTOP */}
          <div className="d-none d-md-block">
            <Topbar />
          </div>

          {/* TOPBAR MOBILE */}
          <div className="d-block d-md-none mb-4">
            <MobileTopbar />
          </div>

          {/* CONTENUTO SCORREVOLE */}
          <main className="flex-grow-1 px-3">
            <PlaylistSection />
            <RadioSection />
            <DeezerSection />
            <ExploreSection />
          </main>

          <div className='mt-3'>
          {/* FOOTER SEMPRE ALLINEATO ALL’ASIDE */}
          <Footer />
          </div>
        </div>

      </div>

      {/* MINI PLAYER MOBILE */}
      <div className="d-block d-md-none">
        <MiniPlayer />
      </div>

    </div>
  );
}
