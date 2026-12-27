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
export function useMeasureGuide() {
  return useQuery({
    queryKey: ["measureGuide"],
    queryFn: () => WebsiteService.getMeasureGuide(),
  });
}

export function useMeasureOrder() {
  return useMutation({
    mutationFn: ({ orderId, data }) =>
      WebsiteService.measureOrder(orderId, data),
  });
}

export function useUpdateOrderMeasurements() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, dimensions }) =>
      WebsiteService.updateOrderMeasurements(orderId, dimensions),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["order", variables.orderId],
      });
    },
  });
}
export function useCreateLibraryOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => WebsiteService.createLibraryOrder(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });
}
export function useUpdateOrderMaterial() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, materialId }) =>
      WebsiteService.updateOrderMaterial(orderId, materialId),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["order", variables.orderId],
      });
    },
  });
}

export function useOrderQuote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderId) =>
      WebsiteService.getOrderQuote(orderId),

    onSuccess: (_, orderId) => {
      queryClient.invalidateQueries({
        queryKey: ["order", orderId],
      });
    },
  });
}

export function useCheckoutOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, data }) =>
      WebsiteService.checkoutOrder(orderId, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["order", variables.orderId],
      });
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
export function useMaterials(heatResistant) {
  return useQuery({
    queryKey: ["materials", heatResistant],
    queryFn: () => WebsiteService.getMaterials(heatResistant),
  });
}
export function useNotifications() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["notifications"],
    queryFn: () => WebsiteService.getNotifications(),
    enabled: !!user,
    refetchInterval: 30000,
    refetchOnWindowFocus: true,
  });
}
export function useSubmitOrderReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, data }) =>
      WebsiteService.submitOrderReview(orderId, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["order", variables.orderId],
      });

      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });

      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });
}

export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) =>
      WebsiteService.markNotificationAsRead(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
}
export function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => WebsiteService.markAllNotificationsAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}