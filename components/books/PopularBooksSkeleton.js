export default function PopularBooksSkeleton({ count = 10 }) {
  return (
    <div className="book-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div className="book-card skeleton-card" key={index}>
          <div className="book-img">
            <div className="skeleton-shimmer skeleton-img"></div>
          </div>

          <div className="book-info">
            <div className="skeleton-shimmer skeleton-title"></div>

            <div className="book-actions">
              <div className="skeleton-shimmer skeleton-price"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}