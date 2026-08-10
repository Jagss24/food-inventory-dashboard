const ROUTE_PAGES = {
  dashboard: "/dashboard",
  foodItems: {
    root: "/food-items",
    new: "/food-items/new",
    edit: (foodItemId: string | number): `/food-items/${string}/edit` =>
      `/food-items/${foodItemId}/edit`,
  },
} as const;

// Recursively extract leaf value types: strings stay strings,
// functions become their return type, objects get walked further.
type ExtractRouteValues<T> = T extends string
  ? T
  : T extends (...args: never[]) => infer R
    ? R
    : T extends object
      ? { [K in keyof T]: ExtractRouteValues<T[K]> }[keyof T]
      : never;

type TRoutePath = ExtractRouteValues<typeof ROUTE_PAGES>;

export { ROUTE_PAGES };
export type { TRoutePath };
