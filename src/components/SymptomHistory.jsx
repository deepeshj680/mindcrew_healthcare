import React, { useEffect, useState } from "react";
import { getSymptoms } from "../api";

export default function SymptomHistory({ user }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      setLoading(true);
      try {
        const all = await getSymptoms();
        setHistory(all.filter((s) => s.userId === user._id));
      } catch (err) {
        setHistory([]);
      }
      setLoading(false);
    }
    if (user) fetchHistory();
  }, [user]);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-blue-100">
      <h2 className="text-2xl font-extrabold mb-4 text-blue-700 flex items-center gap-2">
        <img
          src="https://cdn-icons-png.flaticon.com/128/2966/2966483.png"
          alt="history"
          className="w-8 h-8"
        />
        Your Symptom History
      </h2>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : history.length === 0 ? (
        <div className="text-gray-500">No symptoms submitted yet.</div>
      ) : (
        <ul className="space-y-4">
          {history.map((item) => (
            <li
              key={item._id}
              className="border rounded-xl p-4 bg-gradient-to-br from-blue-50 to-blue-100 shadow"
            >
              <div className="font-semibold text-blue-700">
                {item.description}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(item.createdAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
