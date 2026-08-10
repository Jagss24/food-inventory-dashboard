import { type IPaginationResponseSchema } from "@/types/global-api.type";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import UiButton from "../../Button/UiButton";

type TTablePaginationProps = {
  paginationData: IPaginationResponseSchema;
  isLoading: boolean;
};

const TablePagination = ({
  paginationData,
  isLoading,
}: TTablePaginationProps) => {
  const { first, items, last, next, pages, prev } = paginationData;
  const [searchParams, setSearchParams] = useSearchParams();

  const pageFromUrl = Number(searchParams.get("page"));
  const currentPage =
    Number.isInteger(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1;

  const updatePage = (page: number | null) => {
    if (page === null || isLoading) return;

    const nextSearchParams = new URLSearchParams(searchParams);
    nextSearchParams.set("page", String(page));
    setSearchParams(nextSearchParams);
  };

  return (
    <div className="flex flex-col gap-4 border-t py-4 sm:flex-row sm:items-center sm:justify-between">
      <p
        className="text-center text-sm text-text-secondary sm:text-left"
        aria-live="polite"
      >
        Showing {first}–{last} of {items} items
      </p>

      <nav
        className="flex items-center justify-center gap-2"
        aria-label="Table pagination"
      >
        <UiButton
          type="button"
          onClick={() => updatePage(prev)}
          disabled={prev === null || isLoading}
          className="h-9 px-3"
          aria-label="Go to previous page"
          leftIcon={<ChevronLeft className="size-4" aria-hidden="true" />}
        >
          <span className="hidden sm:inline">Previous</span>
        </UiButton>

        <span
          className="inline-flex h-9 min-w-9 items-center justify-center rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground"
          aria-current="page"
          aria-label={`Page ${currentPage} of ${Math.max(pages, 1)}`}
        >
          {currentPage}
        </span>

        <UiButton
          type="button"
          onClick={() => updatePage(next)}
          disabled={next === null || isLoading}
          className="h-9 px-3"
          aria-label="Go to next page"
          rightIcon={<ChevronRight className="size-4" aria-hidden="true" />}
        >
          <span className="hidden sm:inline">Next</span>
        </UiButton>
      </nav>
    </div>
  );
};

export default TablePagination;
