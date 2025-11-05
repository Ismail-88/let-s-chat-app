import axios from "axios";
import { BASE_URL } from "@/utils/constant";
import type { SignupPayload, LoginPayload } from "@/utils/interfaceTypes";
import { authenticatedRequest } from "./authenticatedRequest";

export const signupAPI = async (data: SignupPayload) => {
  const res = await axios.post(`${BASE_URL}/api/auth/register`, data, {
    withCredentials: true,
  });
  return res.data;
};

export const loginAPI = async (data: LoginPayload) => {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) throw new Error(result.message || "Login failed");

  return result;
};

export const logoutAPI = () =>
  authenticatedRequest({
    url: "/api/auth/logout",
    method: "POST",
  });

export const getCurrentUserAPI = () =>
  authenticatedRequest({
    url: "/api/auth/current-user",
    method: "GET",
  });

export const updateAccountDetailsAPI = (data: any) =>
  authenticatedRequest({
    url: "/api/auth/update-account",
    method: "PATCH",
    data,
  });

export const updateprofilePictureAPI = (data: FormData) =>
  authenticatedRequest({
    url: "/api/auth/update-avatar",
    method: "PATCH",
    data,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
