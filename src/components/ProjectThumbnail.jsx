export default function ProjectThumbnail({ type, images = [], title }) {
  if (images.length > 0) {
    return (
      <div className={`project-art has-images ${type}`}>
        {images.map((image, index) => (
          <img
            key={image}
            className="project-image"
            src={image}
            alt={`${title} screenshot ${index + 1}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`project-art ${type}`}>
      <div className="mock-window">
        <div className="mock-bar">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
        </div>
        <div className="mock-body">
          <div className="mock-panel" />
          <div className="mock-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}
