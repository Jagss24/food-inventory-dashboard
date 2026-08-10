interface IFoodItemFormValues {
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  stockQuantity: number;
  lowStockThreshold?: number;
  image: File | null;
}

export type { IFoodItemFormValues };
