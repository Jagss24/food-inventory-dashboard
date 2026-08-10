import UiFormSection from "@/components/ui/Section/UiFormSection";
import { ImagePlus } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { type IFoodItemFormValues } from "../types/addEditFoodItem.type";
import UiImageInput from "@/components/ui/Input/UiImageInput";

const ImageSection = () => {
  const { control } = useFormContext<IFoodItemFormValues>();

  return (
    <UiFormSection
      eyebrow="Photo"
      title="Food image"
      description="Add a clear image so the item is easy to identify in the inventory."
      Icon={ImagePlus}
    >
      <Controller
        control={control}
        name="image"
        rules={{
          validate: (file) => {
            if (!file) return true;
            if (!file.type.startsWith("image/"))
              return "Choose a valid image file.";
            if (file.size > 5 * 1024 * 1024)
              return "Image must be smaller than 5 MB.";
            return true;
          },
        }}
        render={({ field, fieldState: { error } }) => (
          <UiImageInput
            file={field.value}
            onChange={field.onChange}
            error={error?.message}
          />
        )}
      />
    </UiFormSection>
  );
};

export default ImageSection;
