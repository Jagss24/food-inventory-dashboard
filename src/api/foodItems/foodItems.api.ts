import { API_ENDPOINTS } from "@/constants/api";
import {
  handleDeleteRequest,
  handleGetRequest,
  handlePatchRequest,
  handlePostRequest,
  IGetRequestAPIParams,
} from "@/lib/httpMethods";
import {
  IFoodItemsRequestSchema,
  IFoodItemsResponseSchema,
  IFoodItemsServiceSchema,
} from "./foodItems-api.type";

const getAllFoodItems = (data: Omit<IGetRequestAPIParams, "url">) =>
  handleGetRequest<IFoodItemsServiceSchema>({
    url: API_ENDPOINTS.foodItems.index,
    ...data,
  });

const getFoodItem = ({
  foodItemId,
  data,
}: {
  foodItemId: string;
  data: Omit<IGetRequestAPIParams, "url">;
}) =>
  handleGetRequest<IFoodItemsResponseSchema>({
    url: API_ENDPOINTS.foodItems.single(foodItemId),
    ...data,
  });

const createFoodItem = (payload: IFoodItemsRequestSchema) =>
  handlePostRequest<IFoodItemsResponseSchema, IFoodItemsRequestSchema>({
    url: API_ENDPOINTS.foodItems.index,
    payload,
  });

const updateFoodItem = ({
  foodItemId,
  payload,
}: {
  foodItemId: string;
  payload: Partial<IFoodItemsRequestSchema>;
}) =>
  handlePatchRequest<
    IFoodItemsResponseSchema,
    Partial<IFoodItemsRequestSchema>
  >({
    url: API_ENDPOINTS.foodItems.single(foodItemId),
    payload,
  });

const deleteFoodItem = ({ foodItemId }: { foodItemId: string }) =>
  handleDeleteRequest({ url: API_ENDPOINTS.foodItems.single(foodItemId) });

export {
  getAllFoodItems,
  getFoodItem,
  createFoodItem,
  updateFoodItem,
  deleteFoodItem,
};
