import React, { useState } from "react";

export default function MultiStepForm({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    type: "",
    name: "",
    gender: "",
    build: "",
    clothing: "",
    behavior: [],
    method: [],
    location: "",
    evidenceFiles: [], // store File objects here
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const toggleArrayValue = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));
  };

  const nextStep = () => {
    if (step === 1 && !form.type) {
      alert("⚠️ Please select an incident type before continuing.");
      return;
    }
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  // ✅ Step 1: Event Type
  if (step === 1) {
    return (
      <div>
        <h2 className="text-xl mb-2">Event Type</h2>
        <select
          className="border p-2 rounded w-full"
          value={form.type}
          onChange={(e) => handleChange("type", e.target.value)}
        >
          <option value="">-- Select Type --</option>
          <option value="Shoplifting">Shoplifting</option>
          <option value="Robbery">Robbery</option>
          <option value="Fraud">Fraud</option>
          <option value="Other">Other</option>
        </select>
        <button
          type="button"
          onClick={nextStep}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        >
          Next
        </button>
      </div>
    );
  }

  // ✅ Step 2: Person Details
  if (step === 2) {
    return (
      <div>
        <h2 className="text-xl mb-2">Person Details</h2>
        <input
          type="text"
          placeholder="Name (optional)"
          className="border p-2 w-full mb-2 rounded"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        <div className="space-x-2 mb-4">
          <button
            type="button"
            onClick={() => handleChange("gender", "Male")}
            className={`px-4 py-2 rounded ${
              form.gender === "Male" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Male
          </button>
          <button
            type="button"
            onClick={() => handleChange("gender", "Female")}
            className={`px-4 py-2 rounded ${
              form.gender === "Female" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Female
          </button>
        </div>
        <div className="mt-2 space-x-2 mb-4">
          {["Slender", "Average", "Muscular"].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => handleChange("build", b)}
              className={`px-4 py-2 rounded ${
                form.build === b ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Clothing (e.g. Black Hoodie)"
          className="border p-2 w-full rounded"
          value={form.clothing}
          onChange={(e) => handleChange("clothing", e.target.value)}
        />
        <div className="mt-4 flex justify-between">
          <button
            type="button"
            onClick={prevStep}
            className="px-4 py-2 border rounded bg-gray-200"
          >
            Back
          </button>
          <button
            type="button"
            onClick={nextStep}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  // ✅ Step 3: Behavior & Method
  if (step === 3) {
    return (
      <div>
        <h2 className="text-xl mb-2">Behavior & Method</h2>
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Behavior</h3>
          {["Aggressive", "Erratic"].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => toggleArrayValue("behavior", b)}
              className={`px-4 py-2 m-1 rounded ${
                form.behavior.includes(b)
                  ? "bg-yellow-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Method</h3>
          {["Concealment", "Surveillance"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => toggleArrayValue("method", m)}
              className={`px-4 py-2 m-1 rounded ${
                form.method.includes(m)
                  ? "bg-green-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="mt-4 flex justify-between">
          <button
            type="button"
            onClick={prevStep}
            className="px-4 py-2 border rounded bg-gray-200"
          >
            Back
          </button>
          <button
            type="button"
            onClick={nextStep}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  // ✅ Step 4: Location + File Upload
  if (step === 4) {
    return (
      <div>
        <h2 className="text-xl mb-2">Location & Evidence</h2>
        <input
          type="text"
          placeholder="Location (e.g. Charminar Superstore)"
          className="border p-2 w-full mb-4 rounded"
          value={form.location}
          onChange={(e) => handleChange("location", e.target.value)}
        />
        <input
          type="file"
          multiple
          className="border p-2 w-full mb-4 rounded"
          onChange={(e) =>
            handleChange("evidenceFiles", Array.from(e.target.files))
          }
        />
        <div className="mt-4 flex justify-between">
          <button
            type="button"
            onClick={prevStep}
            className="px-4 py-2 border rounded bg-gray-200"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => onSubmit(form)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    );
  }
}
