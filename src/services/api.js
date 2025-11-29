// Lightweight API facade for demo / local testing
// This keeps all persistence logic in one place and acts like a small API layer.

export async function fetchJobsForEmployer(key) {
  // Simulate async fetch and return parsed JSON
  return new Promise((resolve) => {
    setTimeout(() => {
      try {
        const raw = localStorage.getItem(key);
        resolve(raw ? JSON.parse(raw) : []);
      } catch (e) { resolve([]); }
    }, 120);
  });
}

export async function saveJobsForEmployer(key, jobs) {
  return new Promise((resolve, reject) => {
    try {
      localStorage.setItem(key, JSON.stringify(jobs));
      resolve({ ok: true });
    } catch (e) { reject(e); }
  });
}

// Example placeholder for an API call (uncomment when a real endpoint exists)
export async function getRemoteCompanies() {
  // return fetch('/api/companies').then(r => r.json());
  return new Promise(resolve => setTimeout(() => resolve([]), 200));
}
