import axios from "axios";
import {accessToken,refreshAccess} from "@/services/accounts-api";
import { apiBaseUrl, isMocking, mockAccessToken } from "./api-config";

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  headers: { Accept: "application/json" },
  withCredentials: false,
  timeout: 10000,
  allowAbsoluteUrls: false,
});

axiosInstance.interceptors.request.use((config) => {
  if (typeof window !== "undefined" && accessToken()) config.headers.Authorization = "Bearer "+accessToken();
  if (isMocking) {
    config.headers.Authorization = `Bearer ${mockAccessToken}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(r=>r,async error=>{
  const config=error.config;
  if(error.response?.status!==401||!config||config._retried||isMocking||typeof window==="undefined"||!config.headers?.Authorization)throw error;
  config._retried=true;
  const next=accessToken() && config.headers.Authorization!=="Bearer "+accessToken()?accessToken():await refreshAccess();
  config.headers.Authorization="Bearer "+next;
  return axiosInstance(config);
});
export default axiosInstance;
