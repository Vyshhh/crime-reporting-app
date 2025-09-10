import React from "react";
import MultiStepForm from "../components/MultiStepForm";

export default function ReportForm() {
  const handleSubmit = async (data) => {
    const formData = new FormData();

    // ✅ Basic fields
    formData.append("type", data.type);
    formData.append("location", data.location || "Superstore");
    formData.append("status", "Open");

    // ✅ Person object (stringify since it's nested)
    formData.append(
      "person",
      JSON.stringify({
        name: data.name && data.name.trim() !== "" ? data.name : "Unknown",
        gender: data.gender,
        build: data.build,
        clothing: data.clothing,
        behavior: data.behavior,
        method: data.method,
      })
    );

    // ✅ Attach evidence files
    if (data.evidenceFiles && data.evidenceFiles.length > 0) {
      data.evidenceFiles.forEach((file) => {
        formData.append("evidenceFiles", file);
      });
    }

    console.log("🚀 Sending FormData:", [...formData.entries()]);

    try {
      const res = await fetch("http://localhost:5000/api/reports", {
        method: "POST",
        body: formData, // no Content-Type header → browser sets multipart/form-data
      });

      const json = await res.json();
      console.log("✅ Backend response:", json);

      if (res.ok) {
        alert("✅ Report submitted!");
      } else {
        alert("❌ Error: " + (json.error || "Failed to submit report"));
      }
    } catch (err) {
      console.error("⚠️ Error submitting report:", err);
      alert("⚠️ Failed to submit report. Check console for details.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">New Incident Report</h2>
      <MultiStepForm onSubmit={handleSubmit} />
    </div>
  );
}
