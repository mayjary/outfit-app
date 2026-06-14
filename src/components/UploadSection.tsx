interface UploadSectionProps {
  isUploading: boolean;
  showUploadMenu: boolean;
  onToggleUploadMenu: () => void;
  onUploadTops: () => void;
  onUploadBottoms: () => void;
}

export function UploadSection({
  isUploading,
  showUploadMenu,
  onToggleUploadMenu,
  onUploadTops,
  onUploadBottoms,
}: UploadSectionProps) {
  return (
    <div className="upload-section">
      <button
        className="upload-button"
        onClick={onToggleUploadMenu}
        disabled={isUploading}
        title="Upload new clothing item"
        aria-label="Upload"
      >
        {isUploading ? (
          <div className="loading-spinner" style={{ width: "20px", height: "20px", borderWidth: "2px" }} />
        ) : (
          <span>📁</span>
        )}
      </button>

      {/* Upload Menu */}
      {showUploadMenu && !isUploading && (
        <div className="upload-menu">
          <button
            className="upload-menu-button"
            onClick={() => {
              onUploadTops();
              onToggleUploadMenu();
            }}
          >
            Upload Tops
          </button>
          <button
            className="upload-menu-button"
            onClick={() => {
              onUploadBottoms();
              onToggleUploadMenu();
            }}
          >
            Upload Bottoms
          </button>
        </div>
      )}
    </div>
  );
}
