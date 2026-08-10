import { IPaginationResponseSchema } from "@/types/global-api.type";

interface IFoodItemsResponseSchema {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  stockQuantity: number;
  lowStockThreshold?: number;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

interface IFoodItemsRequestSchema {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  stockQuantity: number;
  lowStockThreshold?: number;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

interface IFoodItemsServiceSchema extends IPaginationResponseSchema {
  data: IFoodItemsResponseSchema[];
}

export type {
  IFoodItemsServiceSchema,
  IFoodItemsResponseSchema,
  IFoodItemsRequestSchema,
};
