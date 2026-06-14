interface OutfitTransferWindowProps {
  show: boolean;
  onClose: () => void;
  onUploadImage: () => void;
}

export function OutfitTransferWindow({
  show,
  onClose,
  onUploadImage,
}: OutfitTransferWindowProps) {
  if (!show) return null;

  return (
    <div
      className="window"
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "300px",
        height: "auto",
        maxHeight: "130px",
        zIndex: 2000,
      }}
    >
      <div className="title-bar">
        <div className="title-bar-text">Outfit Transfer</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close" onClick={onClose}></button>
        </div>
      </div>
      <div className="window-body" style={{ padding: "8px", height: "auto" }}>
        <p style={{ margin: "0 0 8px 0" }}>
          Upload an inspiration image to transfer its style
        </p>
        <div style={{ textAlign: "center" }}>
          <button
            className="default"
            onClick={onUploadImage}
            style={{
              marginTop: "10px",
              padding: "4px 8px",
              fontSize: "12px",
              width: "120px",
              minWidth: "auto",
            }}
          >
            Upload Image
          </button>
        </div>
      </div>
    </div>
  );
}

interface NanoWindowProps {
  show: boolean;
  nanoText: string;
  onClose: () => void;
  onTextChange: (text: string) => void;
  onStyle: () => void;
}

export function NanoWindow({
  show,
  nanoText,
  onClose,
  onTextChange,
  onStyle,
}: NanoWindowProps) {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Nano Bananify Me :D</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal-body">
          <p style={{ margin: "0 0 var(--spacing-md) 0", color: "var(--text-secondary)" }}>
            What should I wear to ...
          </p>
          <textarea
            className="modal-textarea"
            rows={4}
            value={nanoText}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder="Enter an occasion or event..."
          />
        </div>
        <div className="modal-footer">
          <button className="apple-button" onClick={onStyle}>
            Style me!
          </button>
        </div>
      </div>
    </div>
  );
}
