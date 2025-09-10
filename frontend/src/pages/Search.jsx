
import React, { useState, useEffect } from "react";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      const res = await fetch(`http://localhost:5000/api/reports/search?q=${query}`);
      const data = await res.json();
      setResults(data);
    };
    fetchResults();
  }, [query]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Search Reports</h2>
      <input
        type="text"
        placeholder="Search by clothing (e.g. Pink Sweater)"
        className="border p-2 w-full mb-4"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* Show results */}
      <div>
        {results.length === 0 && query.length > 1 && (
          <p className="text-gray-500">No results found</p>
        )}
        {results.map((r) => (
          <div key={r._id} className="p-3 border rounded mb-2 bg-white shadow">
            <p className="font-semibold">Type: {r.type}</p>
            <p>Clothing: {r.person?.clothing}</p>
            <p>Gender: {r.person?.gender}</p>
            <p>Status: {r.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
