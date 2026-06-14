import { RateLimitResult } from "../types";

interface ControlButtonsProps {
  hasApiKey: boolean;
  canGenerateNow: boolean;
  rateLimitStatus: RateLimitResult;
  onRandom: () => void;
  onSelect: () => void;
  onNanoBananify: () => void;
  onOutfitTransfer: () => void;
}

export function ControlButtons({
  hasApiKey,
  canGenerateNow,
  rateLimitStatus,
  onRandom,
  onSelect,
  onNanoBananify,
  onOutfitTransfer,
}: ControlButtonsProps) {
  return (
    <div className="bottom-buttons glass" style={{ padding: "var(--spacing-lg)" }}>
      {/* First Row */}
      <div className="button-row">
        <button
          className="apple-button apple-button-secondary"
          onClick={onRandom}
          title="Random outfit"
          aria-label="Random outfit"
        >
          Random
        </button>
        <button
          className={`apple-button ${!canGenerateNow ? "disabled" : ""}`}
          onClick={onSelect}
          title={
            !hasApiKey
              ? "API key required"
              : !rateLimitStatus.allowed
              ? rateLimitStatus.reason || "Rate limited"
              : "Generate outfit preview"
          }
          disabled={!canGenerateNow}
          aria-label="Generate outfit preview"
        >
          Select
        </button>
      </div>

      {/* Second Row */}
      <div className="button-row">
        <button
          className="apple-button apple-button-secondary"
          onClick={onNanoBananify}
          title="Nano Bananify"
          aria-label="Nano Bananify"
        >
          Nano Bananify
        </button>
        <button
          className="apple-button apple-button-secondary"
          onClick={onOutfitTransfer}
          title="Outfit Transfer"
          aria-label="Outfit Transfer"
        >
          Outfit Transfer
        </button>
      </div>
    </div>
  );
}
