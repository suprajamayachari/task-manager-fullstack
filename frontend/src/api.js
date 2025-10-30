const BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

export async function fetchTasks(params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE}/tasks?${query}`);
  return res.json();
}

export async function createTask(payload) {
  const res = await fetch(`${BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function updateTask(id, payload) {
  const res = await fetch(`${BASE}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE}/tasks/${id}`, { method: 'DELETE' });
  return res.json();
}
