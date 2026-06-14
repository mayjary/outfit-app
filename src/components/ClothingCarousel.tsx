import { LocalClothingItem } from "../types";

interface CarouselControls {
  index: number;
  prev: () => void;
  next: () => void;
}

interface ClothingCarouselProps {
  items: LocalClothingItem[];
  carousel: CarouselControls;
  category: "tops" | "bottoms";
  onImageError: (imageUrl: string) => void;
}

export function ClothingCarousel({
  items,
  carousel,
  category,
  onImageError,
}: ClothingCarouselProps) {
  const isTops = category === "tops";
  const emptyMessage = isTops ? "No tops available" : "No bottoms available";
  const categoryLabel = isTops ? "Tops" : "Bottoms";

  return (
    <div className="section-container glass">
      <h3 style={{ 
        margin: "0 0 var(--spacing-md) 0", 
        fontSize: "18px", 
        fontWeight: "600",
        color: "var(--text-primary)",
        textAlign: "center"
      }}>
        {categoryLabel}
      </h3>
      <div className="nav-buttons">
        <button
          className="nav-button left-button"
          onClick={carousel.prev}
          title={`Previous ${category.slice(0, -1)}`}
          aria-label={`Previous ${category.slice(0, -1)}`}
          disabled={items.length === 0}
        />
        <div className="clothes-window">
          {items.length > 0 && items[carousel.index] ? (
            <img
              src={items[carousel.index].imageUrl}
              alt={items[carousel.index].name}
              className="clothing-item"
              onError={() => onImageError(items[carousel.index].imageUrl)}
            />
          ) : (
            <div className="placeholder-message">
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>
                {isTops ? "👕" : "👖"}
              </div>
              <div>{emptyMessage}</div>
              <div style={{ fontSize: "13px", opacity: 0.7 }}>Click folder to upload</div>
            </div>
          )}
        </div>
        <button
          className="nav-button right-button"
          onClick={carousel.next}
          title={`Next ${category.slice(0, -1)}`}
          aria-label={`Next ${category.slice(0, -1)}`}
          disabled={items.length === 0}
        />
      </div>
    </div>
  );
}
