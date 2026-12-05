import AxiosInstance from "../api/axios-instance";

const WebsiteService = {
  register: async (data) => {
    const response = await AxiosInstance.post("/auth/register", data);
    return response.data;
  },

  login: async (data) => {
    const response = await AxiosInstance.post("/auth/login", data);
    return response.data;
  },

  createOrder: async (data) => {
    const response = await AxiosInstance.post("/orders", data);
    return response.data;
  },

 
  uploadOrderImages: async (orderId, images) => {
    const formData = new FormData();

    images.forEach((image) => {
      if (image.file) {
        formData.append("images", image.file);
      }
    });

    const response = await AxiosInstance.post(
      `/orders/${orderId}/images`,
      formData
    );

    return response.data;
  },

  getOrders: async () => {
    const response = await AxiosInstance.get("/orders");
    return response.data;
  },

  getOrderById: async (id) => {
    const response = await AxiosInstance.get(`/orders/${id}`);
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await AxiosInstance.post("/auth/refresh", {
      refreshToken,
    });
    return response.data;
  },

  logout: async () => {
    const response = await AxiosInstance.post("/auth/logout");
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await AxiosInstance.get("/auth/me");
    return response.data;
  },

  getProductById: async (id) => {
    const response = await AxiosInstance.get(`/library/${id}`);
    return response.data;
  },

  getProducts: async (params = {}) => {
    const response = await AxiosInstance.get("/library", { params });
    return response.data;
  },
};

export default WebsiteService;