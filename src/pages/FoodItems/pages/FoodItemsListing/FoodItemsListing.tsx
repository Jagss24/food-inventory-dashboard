import { useMemo, useState } from "react";
import { IFoodItemsResponseSchema } from "@/api/foodItems/foodItems-api.type";
import UiButton from "@/components/ui/Button/UiButton";
import UiInput from "@/components/ui/Input/UiInput";
import UiTable, { TModifiedColumnDef } from "@/components/ui/Table/UiTable";
import {
  CheckCircle2,
  CircleX,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { useFoodItemsListing } from "./hooks/useFoodItemsListing";
import { useNavigate } from "react-router-dom";
import { ROUTE_PAGES } from "@/constants/pages";
import UIPopupMenu from "@/components/ui/PopupMenu/UIPopupMenu";
import UiConfirmationModal from "@/components/ui/Modal/UiConfirmationModal";

type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

const getStockStatus = (quantity: number): StockStatus => {
  if (quantity === 0) return "out-of-stock";
  if (quantity <= 10) return "low-stock";
  return "in-stock";
};

const statusContent: Record<
  StockStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  "in-stock": {
    label: "In Stock",
    className: "bg-success-subtle text-success",
    icon: CheckCircle2,
  },
  "low-stock": {
    label: "Low Stock",
    className: "bg-warning-subtle text-warning",
    icon: TriangleAlert,
  },
  "out-of-stock": {
    label: "Out of Stock",
    className: "bg-danger-subtle text-danger",
    icon: CircleX,
  },
};

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const FoodItemsListing = () => {
  const {
    searchValue,
    items,
    paginationData,
    emptyMessage,
    isPending,
    isError,
    refetch,
    handleSearchChange,
    handleDelete,
    isDeletePending,
  } = useFoodItemsListing();
  const navigate = useNavigate();

  const [deleteId, setIsDeleteId] = useState<string | null>(null);
  const columns = useMemo<TModifiedColumnDef<IFoodItemsResponseSchema>[]>(
    () => [
      {
        id: "foodItem",
        header: "Food Item",
        cell: ({ row }) => (
          <div className="flex min-w-56 items-center gap-3">
            <img
              src={row.original.imageUrl + "?w=80&q=70"}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className=" shrink-0 rounded-lg border border-border object-cover"
            />
            <div className="flex min-w-0 flex-col gap-1">
              <span className="truncate text-sm font-semibold text-text-primary">
                {row.original.name}
              </span>
              <span className="font-mono text-xs text-text-muted">
                SKU {row.original.sku}
              </span>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <span className="inline-flex rounded-full bg-surface-muted px-3 py-1 text-sm text-text-secondary">
            {row.original.category}
          </span>
        ),
      },
      {
        accessorKey: "price",
        header: "Price",
        cell: ({ row }) => (
          <span className="font-semibold text-text-primary">
            {priceFormatter.format(row.original.price)}
          </span>
        ),
      },
      {
        accessorKey: "stockQuantity",
        header: "Stock",
        cell: ({ row }) => (
          <span className="text-text-secondary">
            {row.original.stockQuantity} units
          </span>
        ),
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => {
          const status =
            statusContent[getStockStatus(row.original.stockQuantity)];
          const StatusIcon = status.icon;

          return (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${status.className}`}
            >
              <StatusIcon className="size-4" aria-hidden="true" />
              {status.label}
            </span>
          );
        },
      },
      {
        accessorKey: "createdAt",
        header: "Added On",
        cell: ({ row }) => (
          <time
            dateTime={row.original.createdAt}
            className="text-text-secondary"
          >
            {dateFormatter.format(new Date(row.original.createdAt))}
          </time>
        ),
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <UIPopupMenu
            ariaLabel={`More actions for ${row.original.name}`}
            trigger={
              <MoreHorizontal
                className="size-5 cursor-pointer"
                aria-hidden="true"
              />
            }
            className="w-auto"
            buttonClassName="data-open:outline-0"
            items={[
              {
                label: "Edit",
                icon: <Pencil className="size-4 mr-3 text-muted" />,
                onClick: () => {
                  navigate(ROUTE_PAGES.foodItems.edit(row.original.id));
                },
              },
              {
                label: "Deleted",
                icon: <Trash2 className="size-4 mr-3 text-danger" />,
                onClick: () => {
                  setIsDeleteId(row.original.id);
                },
              },
            ]}
            renderPoupMenuItem={(item) => {
              return (
                <UiButton
                  type="button"
                  leftIcon={item.icon}
                  className="flex justify-start mb-1 last:mb-0 border-0 font-medium h-auto py-2"
                  fullWidth
                  onClick={item.onClick}
                >
                  {item.label}
                </UiButton>
              );
            }}
          />
        ),
      },
    ],
    [],
  );

  return (
    <section
      className="mx-auto flex w-full max-w-400 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8"
      aria-labelledby="food-items-title"
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary  sm:text-2xl">
            Food Items
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage and monitor your food inventory.
          </p>
        </div>

        <UiButton
          variant="primary"
          leftIcon={<Plus className="size-5" />}
          onClick={() => navigate(ROUTE_PAGES.foodItems.new)}
        >
          Add Food Item
        </UiButton>
      </header>
      <UiInput
        leftIcon={<Search className="size-5" aria-hidden="true" />}
        type="search"
        value={searchValue}
        onChange={(event) => handleSearchChange(event.target.value)}
        placeholder="Search by name or SKU…"
      />
      <UiTable
        data={items}
        columns={columns}
        caption="Food inventory"
        isLoading={isPending}
        isError={isError}
        errorMessage="We couldn’t load the food inventory."
        emptyMessage={emptyMessage}
        onRetry={() => void refetch()}
        getRowId={(item) => item.id}
        paginationData={paginationData}
      />
      {!!deleteId && (
        <UiConfirmationModal
          isOpen={!!deleteId}
          handleClose={() => setIsDeleteId(null)}
          icon={
            <span className="size-10 bg-danger/10 flex items-center justify-center rounded-md">
              <Trash2 className="size-5 text-danger" />
            </span>
          }
          headSection="Do you really wish to delete this entry?"
          subHeading="This action is irreversible once you delete this entry. It will be deleted permannently"
          actionButtonClassName="bg-danger/30 text-danger hover:bg-danger/40"
          onActionButtonClick={async () => {
            await handleDelete(deleteId);
            setIsDeleteId(null);
          }}
          isLoading={isDeletePending}
        />
      )}
    </section>
  );
};

export default FoodItemsListing;
