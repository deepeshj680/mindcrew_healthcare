import React from "react";

export default function AISuggestion({ aiSuggestion, loading, showReasoning }) {
  return (
    <section aria-label="Smart Health Advice" className="mt-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-purple-100">
        <h2 className="text-2xl font-extrabold flex items-center gap-3 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/128/4712/4712027.png"
            alt="AI"
            className="w-8 h-8"
          />
          Smart Health Advice
        </h2>
        <div className="mt-2 border-2 border-blue-100 rounded-2xl p-4 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg animate-fadein">
          {loading ? (
            <div className="text-base text-gray-500 animate-pulse">
              Thinking...
            </div>
          ) : aiSuggestion ? (
            <div>
              <div className="font-semibold text-blue-700 text-lg mb-2">
                {aiSuggestion.suggestion}
              </div>
              {showReasoning && (
                <div className="mt-2 text-xs text-gray-500">
                  Reasoning: {aiSuggestion.reasoning}
                </div>
              )}
            </div>
          ) : (
            <div className="text-base text-gray-500">
              No AI suggestion generated yet. Click "Get Suggestions".
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
