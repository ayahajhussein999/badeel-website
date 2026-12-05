import axios from "axios";

const BASE_URL =
  "https://badeelproject-production.up.railway.app";

const AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});


const getTokenStorage = () => {
  if (localStorage.getItem("refreshToken")) {
    return localStorage;
  }

  if (sessionStorage.getItem("refreshToken")) {
    return sessionStorage;
  }

  return null;
};


AxiosInstance.interceptors.request.use(
  (config) => {
    const storage = getTokenStorage();
    const accessToken = storage?.getItem("accessToken");

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

let refreshPromise = null;


AxiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    const storage = getTokenStorage();
    const refreshToken = storage?.getItem("refreshToken");

    if (!refreshToken) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
    
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            `${BASE_URL}/auth/refresh`,
            { refreshToken },
            {
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
            }
          )
          .then((response) => {
            const data = response.data;

            if (!data.accessToken || !data.refreshToken) {
              throw new Error("Invalid refresh response");
            }

            storage.setItem("accessToken", data.accessToken);
            storage.setItem("refreshToken", data.refreshToken);

            return data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers =
        originalRequest.headers || {};

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

     
      return AxiosInstance(originalRequest);
    } catch (refreshError) {
      const status = refreshError.response?.status;

     
      if (status === 401 || status === 403) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        sessionStorage.removeItem("user");

        if (window.location.pathname !== "/login") {
          window.location.assign("/login");
        }
      }

      return Promise.reject(refreshError);
    }
  }
);

export default AxiosInstance;