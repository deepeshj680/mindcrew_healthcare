import React from "react";

export default function LoginForm({ nameInput, setNameInput, handleLogin }) {
  return (
    <form onSubmit={handleLogin} className="space-y-4" aria-label="Login form">
      <label className="block">
        <div className="text-sm font-medium text-gray-700">
          Your name (mock login)
        </div>
        <input
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          className="mt-1 block w-full rounded-lg border px-3 py-2"
          placeholder="e.g. Deepesh"
          aria-label="Name input"
        />
      </label>
      <div className="flex gap-2">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          type="submit"
          aria-label="Continue"
        >
          Continue
        </button>
        <button
          type="button"
          onClick={() => setNameInput("Test User")}
          className="px-4 py-2 border rounded-lg"
          aria-label="Use demo name"
        >
          Use demo name
        </button>
      </div>
    </form>
  );
}
