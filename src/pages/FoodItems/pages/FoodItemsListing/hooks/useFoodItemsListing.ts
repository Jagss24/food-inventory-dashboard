import { IFoodItemsResponseSchema } from "@/api/foodItems/foodItems-api.type";
import { useDeleteFoodItemMutation } from "@/api/foodItems/foodItems.mutation";
import { useGetAllFoodItems } from "@/api/foodItems/foodItems.queries";
import { QUERY_KEYS } from "@/constants/queryKeys";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import queryClient from "@/lib/queryClient";
import { handleSuccessToast } from "@/lib/toast";
import { IPaginationResponseSchema } from "@/types/global-api.type";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const PAGE_SIZE = 8;
const EMPTY_FOOD_ITEMS: IFoodItemsResponseSchema[] = [];
const EMPTY_PAGINATION: IPaginationResponseSchema = {
  first: 0,
  items: 0,
  last: 0,
  pages: 0,
  next: null,
  prev: null,
};

export const useFoodItemsListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");

  const debouncedSearchValue = useDebouncedValue(searchValue.trim());

  const pageFromUrl = Number(searchParams.get("page"));

  const page =
    Number.isInteger(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1;

  const query = useGetAllFoodItems({
    page: String(page),
    per_page: String(PAGE_SIZE),
    searchParams: debouncedSearchValue
      ? { q: debouncedSearchValue }
      : undefined,
  });

  const deleteFoodItemMutation = useDeleteFoodItemMutation();

  const items = query.data?.data ?? EMPTY_FOOD_ITEMS;

  const paginationData = query.data ?? EMPTY_PAGINATION;

  const emptyMessage = debouncedSearchValue
    ? `No food items match “${debouncedSearchValue}”.`
    : "No food items have been added yet.";

  const handleSearchChange = (value: string) => {
    setSearchValue(value);

    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      nextParams.set("page", "1");
      return nextParams;
    });
  };

  const handleDelete = async (id: string) => {
    return deleteFoodItemMutation.mutateAsync({ foodItemId: id }).then(() => {
      handleSuccessToast({ message: "Food Item Deleted SuccessFully" });
      queryClient.invalidateQueries({ queryKey: [...QUERY_KEYS.FOOD_ITEMS] });
    });
  };

  return {
    searchValue,
    page,
    items,
    paginationData,
    emptyMessage,
    isPending: query.isPending,
    isError: query.isError,
    refetch: query.refetch,
    handleSearchChange,
    handleDelete,
    isDeletePending: deleteFoodItemMutation.isPending,
  };
};
