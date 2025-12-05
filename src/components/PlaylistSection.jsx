export default function PlaylistSection() {
  return (
    <div className="mb-5">
      <h2 className="text-white mb-2 mt-3">Novità</h2>
      <hr />

      <div className="row g-4 px-3">
        
        {/* CARD 1 */}
        <div className="col-12 col-md-6">
          <p className="text-uppercase text-secondary mb-1">
            NUOVA STAZIONE RADIO
          </p>
          <h6 className="text-white mb-3">
            Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill
          </h6>
          <img
            src="/assets/images/1a.png"
            className="rounded-4"
            style={{
              width: "100%",
              objectFit: "cover"
            }}
          />
        </div>

        {/* CARD 2 */}
        <div className="col-12 col-md-6">
          <p className="text-uppercase text-secondary mb-1">
            NUOVA STAZIONE RADIO
          </p>
          <h6 className="text-white mb-3">
            Ecco la nuova casa della musica latina
          </h6>
          <img
            src="/assets/images/1b.png"
            className="rounded-4"
            style={{
              width: "100%",
              objectFit: "cover"
            }}
          />
        </div>

      </div>
    </div>
  );
}