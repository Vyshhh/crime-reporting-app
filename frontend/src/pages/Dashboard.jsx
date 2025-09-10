import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/reports/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => {
        console.error("Error fetching stats:", err);
        setStats({ totalEvents: 0, seriousEvents: 0 });
      });

    fetch("http://localhost:5000/api/reports")
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error("Error fetching reports:", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Overview</h2>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white shadow p-4 rounded">
          Total Events: {stats.totalEvents}
        </div>
        <div className="bg-white shadow p-4 rounded">
          Serious Events: {stats.seriousEvents}
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-4">Recent Reports</h3>
      <div className="space-y-4">
        {reports.map((r) => (
          <div key={r._id} className="bg-white shadow p-4 rounded">
            <p><strong>Type:</strong> {r.type}</p>
            <p>
              <strong>Person:</strong>{" "}
              {r.person?.name ? (
                <Link
                  to={`/map?person=${encodeURIComponent(r.person.name)}`}
                  className="text-blue-500 underline"
                >
                  {r.person.name}
                </Link>
              ) : (
                "Unknown"
              )}
            </p>
            <p><strong>Clothing:</strong> {r.person?.clothing || "N/A"}</p>
            <p className="text-sm text-gray-500">
              {new Date(r.createdAt).toLocaleString()}
            </p>
            <Link
              to={`/report/${r._id}`}
              className="text-sm text-blue-500 underline mt-2 inline-block"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
