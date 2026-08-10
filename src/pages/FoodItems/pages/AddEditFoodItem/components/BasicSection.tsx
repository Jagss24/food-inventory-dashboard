import UiInput from "@/components/ui/Input/UiInput";
import UiSelect from "@/components/ui/Input/UiSelect";
import UiFormSection from "@/components/ui/Section/UiFormSection";
import { Info } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { IFoodItemFormValues } from "../types/addEditFoodItem.type";
import { CATEGORIES } from "../constants/addEditFoodItem.constant";
import UiTextArea from "@/components/ui/Input/UiTextArea";

const categoryOptions = CATEGORIES.map((category) => ({
  label: category,
  value: category,
}));

const BasicSection = () => {
  const { control } = useFormContext<IFoodItemFormValues>();
  return (
    <UiFormSection
      eyebrow="Details"
      title="Basic information"
      description="The name, category, and description shown across the dashboard."
      Icon={Info}
    >
      <div className="grid items-start gap-5 sm:grid-cols-2">
        <Controller
          control={control}
          name="name"
          rules={{
            required: "Food item name is required.",
            minLength: {
              value: 2,
              message: "Enter at least 2 characters.",
            },
          }}
          render={({ field, fieldState: { error } }) => (
            <UiInput
              {...field}
              label="Food item name"
              placeholder="e.g. Margherita Pizza"
              autoComplete="off"
              error={error?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="category"
          rules={{ required: "Select a category." }}
          render={({ field, fieldState: { error } }) => (
            <UiSelect
              {...field}
              label="Category"
              placeholder="Select a category"
              options={categoryOptions}
              error={error?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="sku"
          rules={{ required: "SKU is required." }}
          render={({ field, fieldState: { error } }) => (
            <UiInput
              {...field}
              label="SKU"
              placeholder="FI-019"
              autoComplete="off"
              helperText="Use a unique inventory reference, such as FI-019."
              error={error?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          rules={{
            maxLength: {
              value: 300,
              message: "Description cannot exceed 300 characters.",
            },
          }}
          render={({ field, fieldState: { error } }) => {
            return (
              <UiTextArea
                {...field}
                label="Description"
                placeholder="A short description of the dish…"
                autoComplete="off"
                helperText="Optional. Keep it short and useful for your team."
                error={error?.message}
                required
              />
            );
          }}
        />
      </div>
    </UiFormSection>
  );
};

export default BasicSection;
