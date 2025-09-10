import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

export default function ReportsList() {
  const [reports, setReports] = useState([]);
  const location = useLocation();

  // Check if ?filter=serious is in URL
  const queryParams = new URLSearchParams(location.search);
  const filter = queryParams.get("filter");

  useEffect(() => {
    const fetchReports = async () => {
      const res = await fetch("http://localhost:5000/api/reports");
      let data = await res.json();

      // If "serious" filter is applied, only keep Robbery & Fraud
      if (filter === "serious") {
        data = data.filter((r) =>
          ["Robbery", "Fraud"].includes(r.type)
        );
      }

      setReports(data);
    };
    fetchReports();
  }, [filter]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {filter === "serious" ? "Serious Events" : "All Reports"}
      </h2>

      {reports.length === 0 && (
        <p className="text-gray-500">No reports available.</p>
      )}

      <div className="space-y-3">
        {reports.map((r) => (
          <Link
            key={r._id}
            to={`/report/${r._id}`}
            className="block p-4 bg-white shadow rounded hover:bg-gray-50"
          >
            <p>
              <span className="font-semibold">Type:</span> {r.type}
            </p>
            <p>
              <span className="font-semibold">Clothing:</span>{" "}
              {r.person?.clothing || "N/A"}
            </p>
            <p className="text-sm text-gray-500">
              {new Date(r.createdAt).toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
