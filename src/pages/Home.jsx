import { useMemo, useState } from "react";
import useRestaurants from "../hooks/useRestaurants.js";
import RestaurantCard from "../components/RestaurantCard.jsx";
import SkeletonCard from "../components/SkeletonCard.jsx";
import FilterBar from "../components/FilterBar.jsx";
const QUICK_SEARCHES = ["Biryani", "Pizza", "South Indian", "Desserts"];

export default function Home() {
  const { restaurants, loading, error, reload } = useRestaurants();

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [filters, setFilters] = useState({ topRated: false, pureVeg: false, fast: false });

  function toggleFilter(key) {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function clearAll() {
    setQuery("");
    setSortBy("relevance");
    setFilters({ topRated: false, pureVeg: false, fast: false });
  }

  // Recalculate the visible list only when the data, search, filters or sort change.
  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();

    let list = restaurants.filter((r) => {
      const matchesText =
        text === "" ||
        r.name.toLowerCase().includes(text) ||
        r.cuisines.some((c) => c.toLowerCase().includes(text));
      const matchesRating = !filters.topRated || r.rating >= 4.0;
      const matchesVeg = !filters.pureVeg || r.menu.every((item) => item.veg);
      const matchesFast = !filters.fast || r.deliveryTime < 30;
      return matchesText && matchesRating && matchesVeg && matchesFast;
    });

    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === "time") list = [...list].sort((a, b) => a.deliveryTime - b.deliveryTime);
    if (sortBy === "price") list = [...list].sort((a, b) => a.costForTwo - b.costForTwo);

    return list;
  }, [restaurants, query, filters, sortBy]);

  return (
    <>
        <section className="hero">
  <div className="hero-text">
    <h1>What are you hungry for?</h1>
    <p className="hero-sub">
      Pick a restaurant, add your favourites to the cart and place your order.
    </p>

    <div className="search-box">
      <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <input
        type="search"
        className="search-field"
        placeholder="Search by restaurant or cuisine"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search restaurants"
      />
      {query && (
        <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
          ×
        </button>
      )}
    </div>

    <div className="quick-searches">
      <span>Popular:</span>
      {QUICK_SEARCHES.map((term) => (
        <button key={term} type="button" className="quick-btn" onClick={() => setQuery(term)}>
          {term}
        </button>
      ))}
    </div>
  </div>

  <div className="hero-plates" aria-hidden="true">
    <span>🍛</span>
    <span>🍕</span>
    <span>🥞</span>
  </div>
</section>

      <FilterBar
        filters={filters}
        onToggle={toggleFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {error && (
        <div className="state-box" role="alert">
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <button type="button" className="btn btn-primary" onClick={reload}>
            Try again
          </button>
        </div>
      )}

      {!error && (
        <>
          {!loading && (
            <p className="result-count">
              {visible.length} {visible.length === 1 ? "restaurant" : "restaurants"} near you
            </p>
          )}

          <div className="grid">
            {loading && Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
            {!loading && visible.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
          </div>

          {!loading && visible.length === 0 && (
            <div className="state-box">
              <h2>No restaurants match</h2>
              <p>Try a different search or remove a filter.</p>
              <button type="button" className="btn btn-primary" onClick={clearAll}>
                Clear search and filters
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
