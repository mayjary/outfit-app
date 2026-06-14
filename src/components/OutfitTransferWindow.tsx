import { useState, useRef } from "react";

interface OutfitTransferWindowProps {
  show: boolean;
  onClose: () => void;
  onUploadImage: (file: File) => void;
}

export function OutfitTransferWindow({
  show,
  onClose,
  onUploadImage,
}: OutfitTransferWindowProps) {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!show) return null;

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleTransferClick = () => {
    if (uploadedImage) {
      onUploadImage(uploadedImage);
      onClose();
    }
  };

  const handleClose = () => {
    setUploadedImage(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Outfit Transfer</h2>
          <button className="modal-close" onClick={handleClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal-body">
          <p style={{ margin: "0 0 var(--spacing-lg) 0", color: "var(--text-secondary)" }}>
            Upload an inspiration image to transfer its outfit onto the model
          </p>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            style={{ display: "none" }}
          />

          {!uploadedImage ? (
            <div style={{ textAlign: "center" }}>
              <button
                className="apple-button"
                onClick={handleUploadClick}
              >
                Select Image
              </button>
            </div>
          ) : (
            <div style={{ textAlign: "center" }}>
              {previewUrl && (
                <div style={{ marginBottom: "var(--spacing-lg)" }}>
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="image-preview"
                  />
                  <p style={{ fontSize: "13px", margin: "8px 0 0 0", color: "var(--text-secondary)" }}>
                    {uploadedImage.name}
                  </p>
                </div>
              )}
              <div className="modal-footer" style={{ justifyContent: "center" }}>
                <button
                  className="apple-button apple-button-secondary"
                  onClick={handleUploadClick}
                >
                  Change
                </button>
                <button
                  className="apple-button"
                  onClick={handleTransferClick}
                >
                  Transfer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
