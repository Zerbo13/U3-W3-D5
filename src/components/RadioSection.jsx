export default function RadioSection() {
  return (
    <div className="mb-5">
      <h4 className="text-white mb-3">
        Nuovi episodi radio <i className="bi bi-chevron-right"></i>
      </h4>

      <div className="row row-cols-3 row-cols-lg-5 g-4">

        {/* CARD 1 */}
        <div className="col">
         
            <div
              className="position-relative rounded-4 overflow-hidden"
              style={{ width: "100%" }}
            >
              <img
                src="/assets/images/2a.png"
                alt=""
                style={{ width: "100%", objectFit: "cover" }}
              />
           
            </div>

            <div className="mt-2">
              <h6 className="small mb-0 text-truncate">Pròlogo con Abuelo</h6>
            </div>
        </div>

        {/* CARD 2 */}
        <div className="col">
            <div
              className="position-relative rounded-4 overflow-hidden"
              style={{ width: "100%" }}
            >
              <img
                src="/assets/images/2b.png"
                alt=""
                style={{ width: "100%", objectFit: "cover" }}
              />
            
            </div>

            <div className="mt-2">
              <h6 className="small mb-0 text-truncate">The Wanderer</h6>
            </div>
        </div>

        {/* CARD 3 */}
        <div className="col">
            <div
              className="position-relative rounded-4 overflow-hidden"
              style={{ width: "100%" }}
            >
              <img
                src="/assets/images/2c.png"
                alt=""
                style={{ width: "100%", objectFit: "cover" }}
              />
            
            </div>

            <div className="mt-2">
              <h6 className="small mb-0 text-truncate">Michael Bublè & Carly Pearce</h6>
            </div>
        </div>

        {/* CARD 4 */}
        <div className="col">
            <div
              className="position-relative rounded-4 overflow-hidden"
              style={{ width: "100%" }}
            >
              <img
                src="/assets/images/2d.png"
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            
            </div>

            <div className="mt-2">
              <h6 className="small mb-0 text-truncate">Stephan Moccio: The Zane Love Interview</h6>
            </div>
        </div>

        {/* CARD 5 */}
        <div className="col">
            <div
              className="position-relative rounded-4 overflow-hidden"
              style={{ width: "100%" }}
            >
              <img
                src="/assets/images/2e.png"
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div className="mt-2">
              <h6 className="small mb-0 text-truncate">Chart Spotlight: Julia Michaels </h6>
            </div>
          
        </div>

      </div>
    </div>
  );
}
