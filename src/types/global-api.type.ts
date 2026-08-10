interface IPaginationResponseSchema {
  first: number;
  items: number;
  last: number;
  pages: number;
  next: number | null;
  prev: number | null;
}

export type { IPaginationResponseSchema };
