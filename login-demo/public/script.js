// Small helpers for demo. You can call apiFetch(url, opts) to include Authorization header automatically.
async function apiFetch(url, opts = {}) {
  const token = localStorage.getItem('token');
  const headers = opts.headers || {};
  if (token) headers['Authorization'] = 'Bearer ' + token;
  opts.headers = headers;
  const res = await fetch(url, opts);
  return res;
}
