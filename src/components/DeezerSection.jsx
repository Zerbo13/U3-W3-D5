import { useEffect, useState } from "react";

export default function DeezerSection() {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    fetch("https://striveschool-api.herokuapp.com/api/deezer/search?q=marracash")
      .then(res => res.json())
      .then(json => setTracks(json.data || []));
  }, []);

  return (
    <div className="mb-5">
      <h4 className="text-white mb-3">
        Nuove uscite <i className="bi bi-chevron-right"></i>
      </h4>

      {/* 3 colonne mobile — 5 colonne desktop */}
      <div className="row row-cols-3 row-cols-lg-5 g-4">

        {tracks.slice(0, 10).map(track => (
          <div key={track.id} className="col">

            

              {/* --- IMMAGINE QUADRATA --- */}
              <div
                className="w-100"
                style={{
                  aspectRatio: "1 / 1",
                  backgroundColor: "#222",
                  borderRadius: "10px",
                  overflow: "hidden"
                }}
              >
                <img
                  src={track.album.cover_medium}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                  }}
                />
              </div>

              {/* --- TESTI --- */}
              <div className="mt-2">
                <h6
                  className="small text-white mb-0 text-truncate"
                  title={track.title}
                >
                  {track.title}
                </h6>

                <p
                  className="text-secondary small mb-0 text-truncate"
                  title={track.artist.name}
                >
                  {track.artist.name}
                </p>
              </div>
          </div>
        ))}

      </div>
    </div>
  );
}
