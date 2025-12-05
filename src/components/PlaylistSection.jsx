export default function PlaylistSection() {
  return (
    <div className="mb-4">
      <h4 className="text-white mb-3">Playlist popolari</h4>

      <div className="row g-3">
        <div className="col-6 col-md-3">
          <div className="card bg-secondary text-white p-3">Playlist 1</div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-secondary text-white p-3">Playlist 2</div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-secondary text-white p-3">Playlist 3</div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-secondary text-white p-3">Playlist 4</div>
        </div>
      </div>
    </div>
  );
}
