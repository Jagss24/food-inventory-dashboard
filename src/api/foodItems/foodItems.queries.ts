import { QUERY_KEYS } from "@/constants/queryKeys";
import { useQuery } from "@tanstack/react-query";
import { getAllFoodItems, getFoodItem } from "./foodItems.api";
import { IGetRequestAPIParams } from "@/lib/httpMethods";

const useGetAllFoodItems = ({
  page = "1",
  per_page = "10",
  searchParams,
  enabled = true,
}: Omit<IGetRequestAPIParams, "url" | "signal"> & {
  enabled?: boolean;
  page?: string;
  per_page?: string;
}) => {
  return useQuery({
    queryKey: [...QUERY_KEYS.FOOD_ITEMS, searchParams, page, per_page],
    queryFn: ({ signal }) =>
      getAllFoodItems({
        signal,
        searchParams: { _page: page, _per_page: per_page, ...searchParams },
      }),
    enabled,
  });
};

const useGetFoodItem = ({
  foodItemId,
  searchParams,
  enabled = true,
}: Omit<IGetRequestAPIParams, "url" | "signal"> & {
  foodItemId: string;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [...QUERY_KEYS.FOOD_ITEMS, searchParams, foodItemId],
    queryFn: ({ signal }) =>
      getFoodItem({
        foodItemId,
        data: {
          signal,
          searchParams: { ...searchParams },
        },
      }),
    enabled: !!foodItemId && enabled,
  });
};

export { useGetAllFoodItems, useGetFoodItem };
