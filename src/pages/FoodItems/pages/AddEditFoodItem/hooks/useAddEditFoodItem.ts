import { type IFoodItemsRequestSchema } from "@/api/foodItems/foodItems-api.type";
import {
  useAddFoodItemMutation,
  useUpdateFoodItemMutation,
} from "@/api/foodItems/foodItems.mutation";
import { ROUTE_PAGES } from "@/constants/pages";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { handleSuccessToast } from "@/lib/toast";
import { useNavigate, useParams } from "react-router-dom";
import { type IFoodItemFormValues } from "../types/addEditFoodItem.type";
import { useGetFoodItem } from "@/api/foodItems/foodItems.queries";
import queryClient from "@/lib/queryClient";

const MOCK_IMAGE_URL =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c";

export const useAddEditFoodItem = () => {
  const navigate = useNavigate();
  const { foodItemId = "" } = useParams<{ foodItemId: string }>();
  const isEditing = Boolean(foodItemId);
  const addMutation = useAddFoodItemMutation();
  const updateMutation = useUpdateFoodItemMutation();

  const foodItemQuery = useGetFoodItem({ foodItemId });
  const navigateToListing = () => navigate(ROUTE_PAGES.foodItems.root);

  const submitFoodItem = async (values: IFoodItemFormValues) => {
    const timestamp = new Date().toISOString();

    // This image url used for now is mock image url just for demonstration purpose. in a real world application we would have an api in which we will give the file and it will provide us with the URL for that file
    let imageURL =
      values.image instanceof File
        ? MOCK_IMAGE_URL
        : (foodItemQuery.data?.imageUrl ?? MOCK_IMAGE_URL);

    // Temporary mock metadata until the real backend generates these values.
    const payload: IFoodItemsRequestSchema = {
      id: foodItemId ?? crypto.randomUUID(),
      name: values.name.trim(),
      sku: values.sku.trim(),
      category: values.category,
      description: values.description.trim(),
      price: values.price,
      stockQuantity: values.stockQuantity,
      lowStockThreshold: values.lowStockThreshold,
      imageUrl: imageURL,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    try {
      if (foodItemId) {
        await updateMutation.mutateAsync({ foodItemId, payload });
      } else {
        await addMutation.mutateAsync(payload);
      }

      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.FOOD_ITEMS,
      });

      handleSuccessToast({
        message: isEditing
          ? "Food item updated successfully."
          : "Food item added successfully.",
      });
      navigateToListing();
    } catch {
      // Mutation-level error handling displays the network toast.
    }
  };

  return {
    foodItemId,
    isEditing,
    isPending: addMutation.isPending || updateMutation.isPending,
    navigateToListing,
    submitFoodItem,
    foodItemQuery,
  };
};
