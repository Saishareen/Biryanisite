import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const location = useLocation();

  const query = new URLSearchParams(location.search).get("query");

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/items/search?query=${query}`);
        const data = await response.json();
        setResults(data.items || []);
      } catch (error) {
        console.error("Search failed:", error);
      }
    };

    if (query) fetchSearchResults();
  }, [query]);

  return (
    <div className="container mx-auto mt-6 px-4">
      <h2 className="text-2xl font-bold mb-4">Search results for "{query}"</h2>
      {results.length === 0 ? (
        <p>No items found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {results.map((item) => (
            <div key={item._id} className="border p-4 rounded shadow">
              <img src={item.image} alt={item.name} className="w-full h-40 object-cover mb-2 rounded" />
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p>{item.description}</p>
              <p className="text-green-600 font-bold">₹{item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
