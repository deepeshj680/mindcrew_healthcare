// Simple API utility for CRUD operations
const API_BASE = "http://localhost:5000/api";

export async function createUser(data) {
  const res = await fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getUsers() {
  const res = await fetch(`${API_BASE}/users`);
  return res.json();
}

export async function createSymptom(data) {
  const res = await fetch(`${API_BASE}/symptoms`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getSymptoms() {
  const res = await fetch(`${API_BASE}/symptoms`);
  return res.json();
}

export async function createSuggestion(data) {
  const res = await fetch(`${API_BASE}/suggestions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getSuggestions() {
  const res = await fetch(`${API_BASE}/suggestions`);
  return res.json();
}
