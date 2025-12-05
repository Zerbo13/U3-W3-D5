import useDeezer from "./UseDeezer";

export default function DeezerSection() {
  const tracks = useDeezer("rock");

  return (
    <div className="mb-4">
      <h4 className="text-white mb-3">Nuove uscite (API Deezer)</h4>

      <div className="row g-3">
        {tracks.slice(0, 8).map(track => (
          <div key={track.id} className="col-6 col-md-3">
            <div className="card bg-dark text-white border-0">
              <img src={track.album.cover_medium} className="card-img-top" />
              <div className="card-body px-0">
                <h6 className="small">{track.title}</h6>
                <p className="text-secondary small">{track.artist.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
