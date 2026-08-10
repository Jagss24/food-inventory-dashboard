import UiInput from "@/components/ui/Input/UiInput";
import UiFormSection from "@/components/ui/Section/UiFormSection";
import { IndianRupee } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { type IFoodItemFormValues } from "../types/addEditFoodItem.type";

const PricingSection = () => {
  const { control } = useFormContext<IFoodItemFormValues>();

  return (
    <UiFormSection
      eyebrow="Inventory"
      title="Pricing & stock"
      description="Set the selling price and the quantities used for stock alerts."
      Icon={IndianRupee}
    >
      <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Controller
          control={control}
          name="price"
          rules={{
            required: "Price is required.",
            min: { value: 0, message: "Price cannot be negative." },
          }}
          render={({ field, fieldState: { error } }) => (
            <UiInput
              {...field}
              value={Number.isNaN(field.value) ? "" : field.value}
              onChange={(event) => field.onChange(event.target.valueAsNumber)}
              label="Price"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              leftIcon={<span className="text-sm font-medium">₹</span>}
              error={error?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="stockQuantity"
          rules={{
            required: "Stock quantity is required.",
            min: { value: 0, message: "Stock cannot be negative." },
          }}
          render={({ field, fieldState: { error } }) => (
            <UiInput
              {...field}
              value={Number.isNaN(field.value) ? "" : field.value}
              onChange={(event) => field.onChange(event.target.valueAsNumber)}
              label="Stock quantity"
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              error={error?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="lowStockThreshold"
          rules={{
            min: {
              value: 0,
              message: "Threshold cannot be negative.",
            },
          }}
          render={({ field, fieldState: { error } }) => (
            <UiInput
              {...field}
              value={Number.isNaN(field.value) ? "" : field.value}
              onChange={(event) => field.onChange(event.target.valueAsNumber)}
              label="Low stock threshold"
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              helperText="The item is marked low stock below this quantity."
              error={error?.message}
            />
          )}
        />
      </div>
    </UiFormSection>
  );
};

export default PricingSection;
