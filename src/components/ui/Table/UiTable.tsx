import { IPaginationResponseSchema } from "@/types/global-api.type";
import {
  type ColumnDef,
  type RowData,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import TablePagination from "./components/TablePagination";
import UiButton from "../Button/UiButton";

const uiTableFeatures = tableFeatures({});

type TModifiedColumnDef<T extends RowData> = ColumnDef<
  typeof uiTableFeatures,
  T
>;

interface ITableProps<T extends RowData> {
  data: T[];
  columns: TModifiedColumnDef<T>[];
  caption?: string;
  isLoading?: boolean;
  isError?: boolean;
  emptyMessage?: string;
  errorMessage?: string;
  onRetry?: () => void;
  getRowId?: (row: T) => string;
  paginationData?: IPaginationResponseSchema;
}

const UiTable = <T extends RowData>({
  data,
  columns,
  caption = "Data table",
  isLoading = false,
  isError = false,
  emptyMessage = "No items found.",
  errorMessage = "Unable to load items.",
  onRetry,
  getRowId,
  paginationData,
}: ITableProps<T>) => {
  const table = useTable({
    data,
    columns,
    features: uiTableFeatures,
    getRowId: getRowId ? (row) => getRowId(row) : undefined,
  });

  const columnCount = Math.max(table.getAllLeafColumns().length, 1);
  const rows = table.getRowModel().rows;

  return (
    <>
      <div
        role="region"
        aria-label={`${caption} — scroll horizontally to view all columns`}
        aria-busy={isLoading || undefined}
        tabIndex={0}
        className="w-full max-w-full overflow-x-auto overscroll-x-contain rounded-xl border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <table className="w-full min-w-3xl border-collapse text-left sm:min-w-225">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface-muted">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-border">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-xs tracking-wide text-text-muted uppercase font-medium"
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {isLoading &&
              Array.from({ length: 6 }, (_, rowIndex) => (
                <tr
                  key={`loading-row-${rowIndex}`}
                  className="border-b border-border last:border-b-0"
                >
                  {Array.from({ length: columnCount }, (_, cellIndex) => (
                    <td key={cellIndex} className="px-3 py-3 sm:px-5 sm:py-4">
                      <span
                        aria-hidden="true"
                        className="block h-4 w-4/5 animate-pulse rounded bg-surface-muted"
                      />
                    </td>
                  ))}
                </tr>
              ))}

            {!isLoading && isError && (
              <tr>
                <td
                  colSpan={columnCount}
                  className="px-4 py-10 text-center sm:px-6 sm:py-14"
                >
                  <div
                    role="alert"
                    className="flex flex-col items-center gap-3"
                  >
                    <p className="text-sm font-medium text-danger">
                      {errorMessage}
                    </p>
                    {onRetry && (
                      <UiButton
                        type="button"
                        variant="danger"
                        onClick={onRetry}
                      >
                        Try again
                      </UiButton>
                    )}
                  </div>
                </td>
              </tr>
            )}

            {!isLoading && !isError && rows.length === 0 && (
              <tr>
                <td
                  colSpan={columnCount}
                  className="px-4 py-10 text-center text-sm text-text-muted sm:px-6 sm:py-14"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}

            {!isLoading &&
              !isError &&
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border text-text-primary transition-colors last:border-b-0 hover:bg-surface-muted/60"
                >
                  {row.getAllCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="whitespace-nowrap px-4 py-3 text-sm"
                    >
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {paginationData && (
        <TablePagination
          paginationData={paginationData}
          isLoading={isLoading}
        />
      )}
    </>
  );
};

UiTable.displayName = "UiTable";

export type { TModifiedColumnDef };
export default UiTable;
