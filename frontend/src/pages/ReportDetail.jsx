import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ReportDetail() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/reports/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setReport(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching report:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!report) return <p className="p-6 text-red-500">⚠️ Report not found.</p>;

  return (
    <div className="p-6">
      {/* Back link */}
      <Link to="/" className="text-blue-500 underline mb-4 inline-block">
        ← Back to Dashboard
      </Link>

      <h2 className="text-2xl font-bold mb-4">Report Details</h2>

      {/* Report Info */}
      <div className="bg-white shadow p-4 rounded mb-4">
        <p><strong>Type:</strong> {report.type}</p>
        <p><strong>Description:</strong> {report.description || "N/A"}</p>
        <p><strong>Status:</strong> {report.status}</p>
        <p><strong>Location:</strong> {report.location || "N/A"}</p>
        <p><strong>Date:</strong> {new Date(report.createdAt).toLocaleString()}</p>
      </div>

      {/* Person Info */}
      <div className="bg-white shadow p-4 rounded mb-4">
        <h3 className="text-xl font-semibold mb-2">Person</h3>
        <p><strong>Name:</strong> {report.person?.name || "Unknown"}</p>
        <p><strong>Gender:</strong> {report.person?.gender || "N/A"}</p>
        <p><strong>Build:</strong> {report.person?.build || "N/A"}</p>
        <p><strong>Clothing:</strong> {report.person?.clothing || "N/A"}</p>
        <p><strong>Behavior:</strong> {report.person?.behavior?.join(", ") || "None"}</p>
        <p><strong>Method:</strong> {report.person?.method?.join(", ") || "None"}</p>
      </div>

      {/* Evidence Files */}
      <div className="bg-white shadow p-4 rounded">
        <h3 className="font-semibold mb-2">Evidence Files</h3>
        {report.evidenceFiles?.length > 0 ? (
          <div className="space-y-2">
            {report.evidenceFiles.map((file, i) => {
              const fileUrl = `http://localhost:5000/uploads/${file}`;
              const isImage = file.match(/\.(jpg|jpeg|png|gif)$/i);

              return (
                <div key={i} className="border p-2 rounded">
                  {isImage ? (
                    <img
                      src={fileUrl}
                      alt={`Evidence ${i + 1}`}
                      className="max-w-sm rounded"
                    />
                  ) : (
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    >
                      {file}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p>No evidence uploaded.</p>
        )}
      </div>
    </div>
  );
}
