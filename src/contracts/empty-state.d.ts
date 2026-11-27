import * as React from "react";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Empty State — What a list, table or panel shows while it has nothing yet – an icon on a soft tile, a title, one line and a button for the first step, framed or bare
 */
export declare const EmptyState: React.FC<EmptyStateProps | (Partial<EmptyStateProps> & { demo: true })>;
export declare const EmptyStateRaw: React.FC<EmptyStateProps>;
export declare const EmptyStateDemo: React.FC<Partial<EmptyStateProps>>;

export default EmptyState;
