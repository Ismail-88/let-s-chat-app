import axios, { AxiosRequestConfig } from "axios";
import { BASE_URL } from "@/utils/constant";
import { getCookieValue } from "@/utils/helper";

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export const authenticatedRequest = async (config: CustomAxiosRequestConfig) => {
  try {
    const accessToken = getCookieValue("__Secure_AT");

    const response = await axios({
      ...config,
      baseURL: BASE_URL,
      headers: {
        ...(config.headers || {}),
        Authorization: accessToken ? `Bearer ${accessToken}` : "",
      },
    });

    return response.data;
  } catch (error: any) {
    const originalRequest = config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              originalRequest.headers = {
                ...(originalRequest.headers || {}),
                Authorization: `Bearer ${token}`,
              };
              resolve(axios(originalRequest));
            },
            reject: (err: any) => reject(err),
          });
        });
      }

      isRefreshing = true;

      try {
        // Call refresh endpoint
        const refreshToken = getCookieValue("__Secure_RT");
        const refreshRes = await axios.post(`${BASE_URL}/api/auth/refresh-token`, { refreshToken });

        const newAccessToken = refreshRes.data?.data?.accessToken;

        // Update cookie manually again
        if (newAccessToken) {
          document.cookie = `__Secure_AT=${newAccessToken}; path=/; SameSite=None; Secure`;
        }

        processQueue(null, newAccessToken);

        originalRequest.headers = {
          ...(originalRequest.headers || {}),
          Authorization: `Bearer ${newAccessToken}`,
        };

        return axios(originalRequest).then((res) => res.data);
      } catch (refreshError) {
        await fetch("/api/logout", { method: "POST" });
        processQueue(refreshError, null);

        throw refreshError;
      } finally {
        isRefreshing = false;
      }
    }

    throw error;
  }
};
