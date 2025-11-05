import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getCurrentUserAPI,
  loginAPI,
  logoutAPI,
  signupAPI,
  updateAccountDetailsAPI,
  updateprofilePictureAPI,
} from "@/api/auth";

export const useLogin = () =>
  useMutation({
    mutationFn: loginAPI,
  });

export const useSignup = () =>
  useMutation({
    mutationFn: signupAPI,
  });

export const useLogout = () =>
  useMutation({
    mutationFn: logoutAPI,
  });

export const useGetCurrentUser = () =>
  useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUserAPI,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

export const useUpdateUser = () =>
  useMutation({
    mutationFn: updateAccountDetailsAPI,
  });

export const useUpdateProfilePicture = () =>
  useMutation({
    mutationFn: updateprofilePictureAPI,
  });
