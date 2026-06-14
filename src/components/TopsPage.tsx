import { LocalClothingItem } from "../types";

interface TopsPageProps {
  items: LocalClothingItem[];
  onImageError: (imageUrl: string) => void;
  onUpload: () => void;
}

export function TopsPage({ items, onImageError, onUpload }: TopsPageProps) {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">All Tops</h2>
        <button className="apple-button apple-button-secondary" onClick={onUpload}>
          Add Top
        </button>
      </div>
      
      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👕</div>
          <h3 className="empty-title">No tops yet</h3>
          <p className="empty-description">Add your first top to get started</p>
          <button className="apple-button" onClick={onUpload}>
            Add Top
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

