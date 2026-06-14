interface OutfitPreviewProps {
  hasApiKey: boolean;
  isGenerating: boolean;
  generationProgress: number;
  error: string | null;
  generatedImage: string | null;
  onClearGeneratedImage: () => void;
}

export function OutfitPreview({
  hasApiKey,
  isGenerating,
  generationProgress,
  error,
  generatedImage,
  onClearGeneratedImage,
}: OutfitPreviewProps) {
  return (
    <div className="right-column">
      <div className="outfit-preview">
        {/* Show progress indicator when generating */}
        {hasApiKey && isGenerating && (
          <div className="progress-indicator">
            <div
              className="progress-indicator-bar"
              style={{ width: `${generationProgress}%` }}
            />
          </div>
        )}

        {/* Show model image when not generating and no generated image */}
        {!isGenerating && !generatedImage && (
          <div className="preview-image-container">
            <img
              src="/assets/model.png"
              alt="Model"
              className="preview-image"
            />
          </div>
        )}

        {!hasApiKey && (
          <div className="api-key-message">
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
            <p style={{ margin: 0, fontWeight: "600" }}>Google API key required</p>
            <p style={{ margin: "8px 0 0 0", fontSize: "14px", opacity: 0.7 }}>
              Please set VITE_GOOGLE_API_KEY in your .env file
            </p>
          </div>
        )}

        {hasApiKey && error && !error.includes("composite") && (
          <div className="error-message">
            <p style={{ margin: 0, fontWeight: "600" }}>Error: {error}</p>
            <button onClick={onClearGeneratedImage}>Clear</button>
          </div>
        )}

        {hasApiKey && generatedImage && !isGenerating && (
          <div className="preview-image-container">
            <img
              src={generatedImage}
              alt="Generated Outfit"
              className="preview-image"
            />
          </div>
        )}
      </div>
    </div>
  );
}
