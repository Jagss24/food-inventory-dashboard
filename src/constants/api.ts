export const API_ENDPOINTS = {
  foodItems: {
    index: "/food-items",
    single: (id: string) => `/food-items/${id}`,
  },
  user: {
    me: "/user/me",
  },
} as const;
