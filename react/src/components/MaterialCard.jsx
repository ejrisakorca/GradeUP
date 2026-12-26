import { formatSize } from "../utils/materials.js";

const fileTypes = {
  pdf: { color: "pdf", icon: "bi bi-file-earmark-pdf" },
  doc: { color: "doc", icon: "bi bi-file-earmark-word" },
  docx: { color: "doc", icon: "bi bi-file-earmark-word" },
  rtf: { color: "doc", icon: "bi bi-file-earmark-word" },
  ppt: { color: "ppt", icon: "bi bi-file-earmark-ppt" },
  pptx: { color: "ppt", icon: "bi bi-file-earmark-ppt" },
  jpg: { color: "image", icon: "bi bi-file-earmark-image" },
  jpeg: { color: "image", icon: "bi bi-file-earmark-image" },
  png: { color: "image", icon: "bi bi-file-earmark-image" },
  webp: { color: "image", icon: "bi bi-file-earmark-image" }
};

const otherType = { color: "other", icon: "bi bi-file-earmark-text" };

function MaterialCard(props) {
  const item = props.item;
  const extension = item.fileName.split(".").pop().toLowerCase();
  const type = fileTypes[extension] || otherType;

  function openFile() {
    window.open(URL.createObjectURL(item.file), "_blank");
  }

  function downloadFile() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(item.file);
    link.download = item.fileName;
    link.click();
  }

  return (
    <article className="material-card">
      <div className="material-card-top">
        <span className={"file-type-icon " + type.color}>
          <i className={type.icon}></i>
        </span>
        <details className="material-menu">
          <summary aria-label="Material options">
            <i className="bi bi-three-dots"></i>
          </summary>
          <div className="material-menu-actions">
            <button type="button" onClick={downloadFile}>
              Download
            </button>
            <button type="button" className="delete-material" onClick={props.onDelete}>
              Remove
            </button>
          </div>
        </details>
      </div>
      <span className="material-subject">{item.subject}</span>
      <h3>{item.title}</h3>
      <p className="material-description">{item.description || "No description added."}</p>
      <div className="material-meta">
        <span title={item.fileName}>{item.fileName}</span>
        <span>{formatSize(item.size)}</span>
      </div>
      <button className="material-open" type="button" onClick={openFile}>
        <i className="bi bi-box-arrow-up-right"></i>
        Open material
      </button>
    </article>
  );
}

export default MaterialCard;