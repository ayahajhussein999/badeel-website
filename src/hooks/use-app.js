import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import WebsiteService from "../api/website-service";
import { useAuth } from "./use-auth-context";

export function useLogin() {
  const { setUser } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, password }) =>
      WebsiteService.login({ email, password }),

    onSuccess: (data, variables) => {
      const storage = variables.rememberMe
        ? localStorage
        : sessionStorage;

      ["accessToken", "refreshToken", "user"].forEach((key) => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      });

      storage.setItem("accessToken", data.accessToken);
      storage.setItem("refreshToken", data.refreshToken);
      storage.setItem("user", JSON.stringify(data.user));

      setUser(data.user);
      queryClient.setQueryData(["currentUser"], data.user);
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: WebsiteService.register,
  });
}

// Create Manufacturing Order
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => WebsiteService.createOrder(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });
}

export function useProducts(params = {}) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => WebsiteService.getProducts(params),
  });
}

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: () => WebsiteService.getOrders(),
  });
}

export function useOrderById(id) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: () => WebsiteService.getOrderById(id),
    enabled: !!id,
  });
}

export function useProductById(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => WebsiteService.getProductById(id),
    enabled: !!id,
  });
}

export function useRefreshToken() {
  return useMutation({
    mutationFn: (refreshToken) =>
      WebsiteService.refreshToken(refreshToken),

    onSuccess: (data) => {
      const storage = localStorage.getItem("refreshToken")
        ? localStorage
        : sessionStorage;

      storage.setItem("accessToken", data.accessToken);
      storage.setItem("refreshToken", data.refreshToken);
    },
  });
}