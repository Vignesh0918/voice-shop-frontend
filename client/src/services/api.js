import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── GET request deduplication ──────────────────────────────
// Prevents duplicate in-flight GET requests to the same URL.
// If a GET request is already pending for a given key, subsequent
// callers receive the same promise instead of firing another request.
const inflightRequests = new Map();

function getRequestKey(config) {
  const params = config.params
    ? '?' + new URLSearchParams(config.params).toString()
    : '';
  return `${config.method}:${config.url}${params}`;
}

// Attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('voiceshop_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Deduplicate GET requests
    if (config.method === 'get') {
      const key = getRequestKey(config);
      if (inflightRequests.has(key)) {
        // Return a cancel token that will be resolved by the original request
        const controller = new AbortController();
        config.signal = controller.signal;
        // Store the dedup key so the response interceptor can handle it
        config._dedupKey = key;
        config._isDuplicate = true;
      } else {
        config._dedupKey = key;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Wrap the actual adapter to share promises for duplicate GET requests
const originalRequest = api.defaults.adapter || axios.defaults.adapter;

api.interceptors.request.use((config) => {
  if (config.method === 'get' && config._dedupKey) {
    const key = config._dedupKey;

    if (config._isDuplicate && inflightRequests.has(key)) {
      // Return the existing in-flight promise by hijacking the adapter
      config.adapter = () => inflightRequests.get(key);
      return config;
    }

    // Wrap the request in a shared promise
    const sharedPromise = new Promise((resolve, reject) => {
      config._resolveShared = resolve;
      config._rejectShared = reject;
    });
    inflightRequests.set(key, sharedPromise);
  }

  return config;
});

// Handle 401 responses — auto logout, and manage dedup cache
api.interceptors.response.use(
  (response) => {
    // Clear dedup entry on success
    const key = response.config._dedupKey;
    if (key && inflightRequests.has(key)) {
      if (response.config._resolveShared) {
        response.config._resolveShared(response);
      }
      inflightRequests.delete(key);
    }
    return response;
  },
  (error) => {
    // Clear dedup entry on error
    const key = error.config?._dedupKey;
    if (key && inflightRequests.has(key)) {
      if (error.config._rejectShared) {
        error.config._rejectShared(error);
      }
      inflightRequests.delete(key);
    }

    if (error.response && error.response.status === 401) {
      localStorage.removeItem('voiceshop_token');
      localStorage.removeItem('voiceshop_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
