export default function BookDetailsSkeleton() {
  return (
    <section className="book-details">
      <div className="book-details-container">
        <div className="book-details-img">
          <div className="main-image">
            <div className="skeleton-shimmer skeleton-detail-main-img"></div>
          </div>

          <div className="thumb-images">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="skeleton-shimmer skeleton-detail-thumb"
              />
            ))}
          </div>
        </div>

        <div className="book-details-info">
          <div className="skeleton-shimmer skeleton-detail-title"></div>
          <div className="skeleton-shimmer skeleton-detail-author"></div>
          <div className="skeleton-shimmer skeleton-detail-desc"></div>
          <div className="skeleton-shimmer skeleton-detail-price"></div>

          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="skeleton-shimmer skeleton-detail-info"
            />
          ))}

          <div className="skeleton-shimmer skeleton-detail-button"></div>
        </div>
      </div>
    </section>
  );
}