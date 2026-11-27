import * as React from "react";

export interface BreadcrumbProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Breadcrumb — Where a page sits and the way back up – links with quiet separators, the current page last, a long middle folded into a … menu, long names shortened with the full one on hover
 */
export declare const Breadcrumb: React.FC<BreadcrumbProps | (Partial<BreadcrumbProps> & { demo: true })>;
export declare const BreadcrumbRaw: React.FC<BreadcrumbProps>;
export declare const BreadcrumbDemo: React.FC<Partial<BreadcrumbProps>>;

export default Breadcrumb;
