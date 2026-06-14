import { LocalClothingItem } from "../types";

interface BottomsPageProps {
  items: LocalClothingItem[];
  onImageError: (imageUrl: string) => void;
  onUpload: () => void;
}

export function BottomsPage({ items, onImageError, onUpload }: BottomsPageProps) {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">All Bottoms</h2>
        <button className="apple-button apple-button-secondary" onClick={onUpload}>
          Add Bottom
        </button>
      </div>
      
      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👖</div>
          <h3 className="empty-title">No bottoms yet</h3>
          <p className="empty-description">Add your first bottom to get started</p>
          <button className="apple-button" onClick={onUpload}>
            Add Bottom
          </button>
        </div>
      ) : (
        <div className="grid-container">
          {items.map((item) => (
            <div key={item.id} className="grid-item glass">
              <div className="grid-item-image-container">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="grid-item-image"
                  onError={() => onImageError(item.imageUrl)}
                />
              </div>
              <div className="grid-item-label">{item.name}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

