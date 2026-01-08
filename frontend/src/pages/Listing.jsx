import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function Listing() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchListings() {
      try {
        const res = await fetch(`${API_BASE}/listings`, {
          method: "GET",
          mode: "cors",
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        setListings(json.data);
      } catch (err) {
        setError(err.message);
      }
    }
    fetchListings();
  }, []);

  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <div>
        <h1>Listings</h1>

        <ul>
          {listings.map((item) => (
            <li key={item._id}>
              <h2>
                <p>{item.title}</p>
              </h2>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
