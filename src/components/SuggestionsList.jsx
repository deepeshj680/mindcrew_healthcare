import React from "react";

export default function SuggestionsList({ suggestions, showReasoning }) {
  return (
    <section className="mt-6" aria-label="Health Suggestions For You">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-100">
        <h2 className="text-2xl font-extrabold flex items-center gap-3 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/128/2966/2966483.png"
            alt="suggestion"
            className="w-8 h-8"
          />
          Health Suggestions For You
        </h2>
        {suggestions.length === 0 ? (
          <div className="text-base text-gray-500 py-4 text-center">
            No rule matched. Try being more specific.
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
            {suggestions.map((s) => (
              <li
                key={s.id}
                className="border-2 border-blue-100 rounded-2xl p-4 bg-gradient-to-br from-blue-50 to-green-50 shadow-lg flex flex-col items-start animate-fadein hover:shadow-2xl transition-shadow duration-200"
              >
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/2966/2966483.png"
                    alt="icon"
                    className="w-8 h-8"
                  />
                  <span className="font-bold text-blue-700 text-lg">
                    {s.title}
                  </span>
                </div>
                <div className="text-base text-gray-700 mb-2">
                  {s.suggestion}
                </div>
                <div className="text-sm text-gray-500">
                  <span className="mr-2">Score: {s.score}</span>
                  <span>Confidence: {s.confidence}</span>
                </div>
                {showReasoning && (
                  <div className="mt-2 text-xs text-gray-500">
                    Rationale: {s.rationale}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
