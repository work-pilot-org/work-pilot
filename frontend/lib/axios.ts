import axios from "axios";
import { useAuthStore } from "@/store/authStore";

import toast from "react-hot-toast";

const responseInterceptor = (response: any) => response;

const errorInterceptor = async (error: any) => {
  if (error.response) {
    const status = error.response.status;

    // Parse FastAPI validation errors (422) where detail is an array
    if (error.response.data && Array.isArray(error.response.data.detail)) {
      const messages = error.response.data.detail.map((d: any) => {
        const field = d.loc && d.loc.length > 0 ? d.loc[d.loc.length - 1] : "Field";
        return `${field}: ${d.msg}`;
      });
      const finalMessage = messages.join(', ');
      // Overwrite detail so repositories see a string
      error.response.data.detail = finalMessage;
      error.message = finalMessage;
      if (status !== 401 && status !== 403) {
        toast.error(finalMessage);
      }
    } else if (error.response.data && typeof error.response.data.detail === "string") {
      error.message = error.response.data.detail;
      if (status !== 401 && status !== 403) {
        toast.error(error.message);
      }
    }

    // Auto-logout on 401 (Unauthorized), unless it's the login, logout, or refresh endpoint
    if (status === 401 && !error.config.url?.includes("/login") && !error.config.url?.includes("/logout") && !error.config.url?.includes("/refresh")) {
      toast.error("Session expired. Please log in again.");
      useAuthStore.getState().logout();
      window.location.href = "/login";
    }

    // Toast on 403 (Forbidden)
    if (status === 403) {
      toast.error("You do not have permission to perform this action.");
    }

    // Toast on 500+ (Server errors)
    if (status >= 500) {
      toast.error("An unexpected server error occurred. Please try again later.");
    }
  } else if (error.request) {
    // Network errors (no response)
    error.message = "Network error. Please check your connection.";
    toast.error(error.message);
  }

  return Promise.reject(error);
};

function createClient(baseURL: string) {
  const client = axios.create({
    baseURL,
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
  });
  client.interceptors.request.use(config => {
    const token = useAuthStore.getState().token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
  client.interceptors.response.use(responseInterceptor, errorInterceptor);
  return client;
}

export const api = createClient(process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || "http://localhost:8001");
export const hrApi = createClient(process.env.NEXT_PUBLIC_HR_SERVICE_URL || "http://localhost:8002");
export const itApi = createClient(process.env.NEXT_PUBLIC_IT_SERVICE_URL || "http://localhost:8004");
export const workflowApi = createClient(process.env.NEXT_PUBLIC_WORKFLOW_SERVICE_URL || "http://localhost:8006");
export const aiApi = createClient(process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8003");
export const analyticsApi = createClient(process.env.NEXT_PUBLIC_ANALYTICS_SERVICE_URL || "http://localhost:8007");
export const notificationApi = createClient(process.env.NEXT_PUBLIC_NOTIFICATION_SERVICE_URL || 'http://localhost:8005');
