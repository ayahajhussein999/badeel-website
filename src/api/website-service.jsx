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
  if (!Array.isArray(images) || images.length < 3) {
    throw new Error("يجب رفع 3 صور على الأقل.");
  }

  const formData = new FormData();

  images.forEach((image) => {
    const file = image?.file || image;

    if (file instanceof File) {
      formData.append("images", file);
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

  getMeasureGuide: async () => {
    const response = await AxiosInstance.get("/orders/measure-guide");
    return response.data;
  },

  measureOrder: async (orderId) => {
    const response = await AxiosInstance.post(
      `/orders/${orderId}/measure`
    );
    return response.data;
  },

  updateOrderMeasurements: async (orderId, dimensions) => {
    const response = await AxiosInstance.patch(
      `/orders/${orderId}/measurements`,
      {
        lengthMm: Number(dimensions.lengthMm),
        widthMm: Number(dimensions.widthMm),
        heightMm: Number(dimensions.heightMm),
      }
    );

    return response.data;
  },

  updateOrderMaterial: async (orderId, materialId) => {
    const response = await AxiosInstance.patch(
      `/orders/${orderId}/material`,
      { materialId }
    );

    return response.data;
  },

  getOrderQuote: async (orderId) => {
    const response = await AxiosInstance.post(
      `/orders/${orderId}/quote`
    );

    return response.data;
  },

  checkoutOrder: async (orderId, data) => {
    const response = await AxiosInstance.post(
      `/orders/${orderId}/checkout`,
      data
    );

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

  getMaterials: async (heatResistant) => {
    const response = await AxiosInstance.get("/materials", {
      params:
        heatResistant === undefined
          ? {}
          : { heatResistant },
    });

    return response.data;
  },
  getNotifications: async () => {
  const response = await AxiosInstance.get("/notifications");
  return response.data;
},
createLibraryOrder: async (data) => {
  const response = await AxiosInstance.post("/orders/library", data);
  return response.data;
},
markNotificationAsRead: async (id) => {
  const response = await AxiosInstance.patch(
    `/notifications/${id}/read`
  );
  return response.data;
},
markAllNotificationsAsRead: async () => {
  await AxiosInstance.patch("/notifications/read-all");
},
submitOrderReview: async (orderId, data) => {
  const response = await AxiosInstance.post(
    `/orders/${orderId}/review`,
    data
  );
  return response.data;
},
};

export default WebsiteService;