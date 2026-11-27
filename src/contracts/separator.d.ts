import * as React from "react";

export interface SeparatorProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Separator — A thin line between groups – across or upright between tools, an optional word in its middle like "or" or "Earlier", decorative or a real separator for screen readers
 */
export declare const Separator: React.FC<SeparatorProps | (Partial<SeparatorProps> & { demo: true })>;
export declare const SeparatorRaw: React.FC<SeparatorProps>;
export declare const SeparatorDemo: React.FC<Partial<SeparatorProps>>;

export default Separator;
