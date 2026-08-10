import { cn } from "@/lib/clsx";
import { ImagePlus, Trash2, UploadCloud } from "lucide-react";
import { useEffect, useId, useMemo } from "react";

type UiImageInputProps = {
  id?: string;
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
};

const UiImageInput = ({ id, file, onChange, error }: UiImageInputProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const previewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file],
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const selectFile = (files: FileList | null) => {
    onChange(files?.[0] ?? null);
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-text-primary">
        Food image
      </span>

      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          selectFile(event.dataTransfer.files);
        }}
        className={cn(
          "group relative min-h-52 overflow-hidden rounded-xl border border-dashed bg-surface-muted transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/20 sm:min-h-60 border-border-strong hover:border-primary",
          error && "border-danger",
        )}
      >
        <input
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-describedby={inputId}
          aria-invalid={Boolean(error)}
          onChange={(event) => selectFile(event.target.files)}
          className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
        />

        {previewUrl ? (
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <img
              src={previewUrl}
              alt="Selected food item preview"
              className="max-h-52 max-w-full rounded-lg object-contain sm:max-h-60"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3">
              <p className="min-w-0 truncate text-sm font-medium text-text-primary">
                {file?.name}
              </p>
              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  onChange(null);
                }}
                className="relative z-20 inline-flex size-9 shrink-0 items-center justify-center rounded-md text-danger transition-colors hover:bg-danger-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Remove selected image"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="pointer-events-none flex min-h-52 flex-col items-center justify-center px-5 py-8 text-center sm:min-h-60">
            <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-surface text-primary">
              <ImagePlus className="size-6" aria-hidden="true" />
            </span>
            <p className="flex flex-wrap items-center justify-center gap-1.5 text-sm font-medium text-text-primary sm:text-base">
              <UploadCloud className="size-4 text-primary" aria-hidden="true" />
              Drag and drop an image, or
              <span className="text-primary underline underline-offset-4">
                choose a file
              </span>
            </p>
            <p className="mt-2 text-xs text-text-muted">
              JPG, PNG or WEBP · Maximum 5 MB
            </p>
          </div>
        )}
      </div>

      {error && (
        <p id={inputId} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
};

export type { UiImageInputProps };
export default UiImageInput;
