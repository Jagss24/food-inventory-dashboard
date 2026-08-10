import { useMutation } from "@tanstack/react-query";
import {
  createFoodItem,
  deleteFoodItem,
  updateFoodItem,
} from "./foodItems.api";
import { handleNetworkError } from "@/lib/toast";

const useAddFoodItemMutation = () => {
  return useMutation({
    mutationFn: createFoodItem,
    onError: handleNetworkError,
  });
};

const useUpdateFoodItemMutation = () => {
  return useMutation({
    mutationFn: updateFoodItem,
    onError: handleNetworkError,
  });
};

const useDeleteFoodItemMutation = () => {
  return useMutation({
    mutationFn: deleteFoodItem,
    onError: handleNetworkError,
  });
};

export {
  useAddFoodItemMutation,
  useUpdateFoodItemMutation,
  useDeleteFoodItemMutation,
};
