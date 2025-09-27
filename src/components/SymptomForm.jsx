import React from "react";

export default function SymptomForm({
  symptomsText,
  setSymptomsText,
  handleSuggest,
  showReasoning,
  setShowReasoning,
  loading,
}) {
  return (
    <form
      onSubmit={handleSuggest}
      className="space-y-3"
      aria-label="Symptom form"
    >
      <div className="bg-white rounded-2xl shadow-xl p-6 mb-4 border border-blue-100">
        <div className="flex items-center gap-4 mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/128/2966/2966483.png"
            alt="symptom"
            className="w-12 h-12 drop-shadow"
          />
          <span className="text-2xl font-extrabold text-blue-700">
            Describe Your Symptoms
          </span>
        </div>
        <textarea
          value={symptomsText}
          onChange={(e) => setSymptomsText(e.target.value)}
          rows={5}
          placeholder={`e.g. I've had a fever of 101°F for 2 days and a sore throat. I'm also coughing sometimes.`}
          className="mt-1 block w-full rounded-xl border-2 border-blue-200 px-4 py-3 bg-gradient-to-br from-blue-50 to-blue-100 shadow focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
          aria-label="Symptoms input"
        />
        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            className="px-5 py-2 bg-green-600 text-white rounded-xl font-semibold shadow hover:bg-green-700 hover:scale-105 transition-transform duration-200"
            aria-label="Get Suggestions"
            disabled={loading}
          >
            {loading ? "Loading..." : "Get Suggestions"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSymptomsText("I have chest pain and shortness of breath");
            }}
            className="px-5 py-2 border rounded-xl font-semibold shadow hover:bg-blue-100 hover:scale-105 transition-transform duration-200"
            aria-label="Load example: chest pain"
          >
            Load example: chest pain
          </button>
          <label className="flex items-center gap-2 ml-auto text-sm">
            <input
              type="checkbox"
              checked={showReasoning}
              onChange={() => setShowReasoning(!showReasoning)}
              aria-label="Show reasoning"
              className="accent-blue-600"
            />
            Show reasoning
          </label>
        </div>
      </div>
    </form>
  );
}
