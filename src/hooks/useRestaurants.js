import { useCallback, useEffect, useState } from "react";

// Fetches restaurants from /restaurants.json (our mock API).
// Returns the data plus loading and error states so pages can show the right UI.
export default function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}restaurants.json`);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      setRestaurants(data);
    } catch (err) {
      setError("We could not load restaurants. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { restaurants, loading, error, reload: load };
}
