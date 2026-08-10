import UiButton from "@/components/ui/Button/UiButton";
import { ArrowLeft, PackagePlus, Save } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import BasicSection from "./components/BasicSection";
import ImageSection from "./components/ImageSection";
import PricingSection from "./components/PricingSection";
import { type IFoodItemFormValues } from "./types/addEditFoodItem.type";
import { useAddEditFoodItem } from "./hooks/useAddEditFoodItem";
import { useEffect } from "react";

const AddEditFoodItem = () => {
  const {
    isEditing,
    isPending,
    navigateToListing,
    submitFoodItem,
    foodItemQuery,
  } = useAddEditFoodItem();

  const formMethods = useForm<IFoodItemFormValues>({
    defaultValues: {
      name: "",
      sku: "",
      category: "",
      description: "",
      price: 0,
      stockQuantity: 0,
      lowStockThreshold: 10,
      image: null,
    },
  });

  useEffect(() => {
    const singleFoodItemData = foodItemQuery.data;
    if (singleFoodItemData) {
      formMethods.reset({ ...singleFoodItemData });
    }
  }, [foodItemQuery.data]);

  return (
    <main className="mx-auto w-full max-w-300 px-4 py-6 sm:px-6 lg:px-8">
      <UiButton
        onClick={navigateToListing}
        leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
        className="mb-4 h-auto border-0 bg-transparent px-0 font-medium text-text-muted hover:bg-transparent hover:text-primary"
      >
        Back to food items
      </UiButton>

      <header className="mb-6 flex items-start gap-3 sm:mb-7">
        <span
          aria-hidden="true"
          className="mt-0.5 hidden size-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground sm:flex"
        >
          <PackagePlus className="size-4" />
        </span>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            {isEditing ? "Edit Food Item" : "Add Food Item"}
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            {isEditing
              ? "Update the item details and inventory information."
              : "Add a new item to your food inventory."}
          </p>
        </div>
      </header>

      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(submitFoodItem)}
          noValidate
          className="overflow-hidden rounded-2xl border border-border bg-surface"
        >
          <BasicSection />
          <PricingSection />
          <ImageSection />

          <div className="flex flex-col-reverse gap-3 border-t border-border bg-surface-muted px-4 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-7 lg:px-8">
            <UiButton
              type="button"
              onClick={navigateToListing}
              className="w-full sm:w-auto"
            >
              Cancel
            </UiButton>
            <UiButton
              type="submit"
              variant="primary"
              isLoading={isPending}
              leftIcon={
                isEditing ? (
                  <Save className="size-4" />
                ) : (
                  <PackagePlus className="size-4" />
                )
              }
              className="w-full sm:w-auto"
            >
              {isEditing ? "Save Changes" : "Add Food Item"}
            </UiButton>
          </div>
        </form>
      </FormProvider>
    </main>
  );
};

export default AddEditFoodItem;
