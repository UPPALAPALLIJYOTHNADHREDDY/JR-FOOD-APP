// Grey placeholder shown while restaurants are loading.
export default function SkeletonCard() {
  return (
    <div className="card skeleton" aria-hidden="true">
      <div className="card-art skeleton-block" />
      <div className="card-body">
        <div className="skeleton-line wide skeleton-block" />
        <div className="skeleton-line skeleton-block" />
        <div className="skeleton-line short skeleton-block" />
      </div>
    </div>
  );
}
