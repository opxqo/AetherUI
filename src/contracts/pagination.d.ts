import * as React from "react";

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Pagination — Pages of a long list – the range you see, previous and next, page numbers with … between them and rows per page, tabular numbers that keep the row still from 1 page to 10,000
 */
export declare const Pagination: React.FC<PaginationProps | (Partial<PaginationProps> & { demo: true })>;
export declare const PaginationRaw: React.FC<PaginationProps>;
export declare const PaginationDemo: React.FC<Partial<PaginationProps>>;

export default Pagination;
