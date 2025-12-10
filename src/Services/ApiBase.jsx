import axios from "axios";
import { getStore } from "../Utility/StoreRef/StoreRef";
import { setSessionExpired } from "../Redux/Slices/SessionSlice";

const API_BASE_URL = `${import.meta.env.VITE_API_URL}`;

const getToken = () => {
  const token = JSON.parse(localStorage.getItem("authToken"))?.access_token;
  return token ? `Bearer ${token}` : "";
};

const ApiBase = axios.create({
  baseURL: API_BASE_URL,
});

const controllers = new Map();
const activeControllers = new Map();

// ✅ Add Authorization header
ApiBase.interceptors.request.use((config) => {
  config.headers.Authorization = getToken();
  if (config.cancelKey) {
    if (activeControllers.has(config.cancelKey)) {
      activeControllers.get(config.cancelKey).abort();
    }
    const controller = new AbortController();
    config.signal = controller.signal;
    activeControllers.set(config.cancelKey, controller);
  }
  return config;
});

// ========================
// 🔁 TOKEN REFRESH HANDLING
// ========================
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

ApiBase.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;
    if (err.response?.status === 498 && !originalRequest._retry) {
      originalRequest._retry = true;
      if (isRefreshing) {
        // Wait until refresh done
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              originalRequest.headers["Authorization"] = `Bearer ${token}`;
              resolve(ApiBase(originalRequest));
            },
            reject: (err) => reject(err),
          });
        });
      }
      isRefreshing = true;
      try {
        const refreshToken = JSON.parse(
          localStorage.getItem("authToken")
        )?.refresh_token;

        const { data } = await axios.post(
          `${API_BASE_URL}/auth/refresh`,
          { refreshToken },
          {
            headers: { Authorization: getToken() },
          }
        );
        const updatedToken = {
          ...JSON.parse(localStorage.getItem("authToken")),
          access_token: data.access_token,
        };
        localStorage.setItem("authToken", JSON.stringify(updatedToken));

        processQueue(null, data.access_token);

        // Retry original request
        originalRequest.headers[
          "Authorization"
        ] = `Bearer ${data.access_token}`;
        return ApiBase(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        const store = getStore();
        store.dispatch(setSessionExpired(true));
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }
    if (err.name === "CanceledError" || err.name === "AbortError") {
      return Promise.reject({ canceled: true });
    }
    return Promise.reject(err);
  }
);


export const cancelRequest = (cancelKey) => {
  if (activeControllers.has(cancelKey)) {
    activeControllers.get(cancelKey).abort();
    activeControllers.delete(cancelKey);
  }
};

// ==============================
// 🚀 REQUEST CANCELLATION LOGIC
// ==============================



const cancelPreviousRequest = (key) => {
  if (controllers.has(key)) {
    const controller = controllers.get(key);
    controller.abort(); // cancel previous request
    controllers.delete(key);
  }
};

// 🔹 Helper to create unique request key
const createKey = (url, params = {}, data = {}) => {
  return `${url}?${JSON.stringify(params)}&${JSON.stringify(data)}`;
};

// ========================
// 🌐 API WRAPPER FUNCTIONS
// ========================

export const get = async (url, params = {}, headers = {}) => {
  const key = createKey(url, params);
  cancelPreviousRequest(key);
  const controller = new AbortController();
  controllers.set(key, controller);

  try {
    const response = await ApiBase.get(url, {
      params,
      headers,
      signal: controller.signal,
    });
    controllers.delete(key);
    return response;
  } catch (err) {
    if (err.name === "CanceledError" || err.code === "ERR_CANCELED") {
      return Promise.reject("Request canceled");
    }
    throw err;
  }
};

export const post = async (url, data, headers = {}, responseType = "json") => {
  const key = createKey(url, {}, data);
  cancelPreviousRequest(key);
  const controller = new AbortController();
  controllers.set(key, controller);

  try {
    const response = await ApiBase.post(url, data, {
      headers,
      responseType,
      signal: controller.signal,
    });
    controllers.delete(key);
    return response;
  } catch (err) {
    if (err.name === "CanceledError" || err.code === "ERR_CANCELED") {
      return Promise.reject("Request canceled");
    }
    throw err;
  }
};

export const put = async (url, data) => {
  const key = createKey(url, {}, data);
  cancelPreviousRequest(key);
  const controller = new AbortController();
  controllers.set(key, controller);

  try {
    const response = await ApiBase.put(url, data, {
      signal: controller.signal,
    });
    controllers.delete(key);
    return response;
  } catch (err) {
    if (err.name === "CanceledError" || err.code === "ERR_CANCELED") {
      return Promise.reject("Request canceled");
    }
    throw err;
  }
};

export const del = async (url, params = {}) => {
  const key = createKey(url, params);
  cancelPreviousRequest(key);
  const controller = new AbortController();
  controllers.set(key, controller);

  try {
    const response = await ApiBase.delete(url, {
      params,
      signal: controller.signal,
    });
    controllers.delete(key);
    return response;
  } catch (err) {
    if (err.name === "CanceledError" || err.code === "ERR_CANCELED") {
      return Promise.reject("Request canceled");
    }
    throw err;
  }
};

export const patch = async (url, data = {}, query = {}, headers = {}) => {
  const key = createKey(url, query, data);
  cancelPreviousRequest(key);
  const controller = new AbortController();
  controllers.set(key, controller);

  try {
    const response = await ApiBase.patch(url, data, {
      params: query,
      headers,
      signal: controller.signal,
    });
    controllers.delete(key);
    return response;
  } catch (err) {
    if (err.name === "CanceledError" || err.code === "ERR_CANCELED") {
      return Promise.reject("Request canceled");
    }
    throw err;
  }
};
