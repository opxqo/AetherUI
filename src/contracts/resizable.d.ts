import * as React from "react";

export interface ResizableProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Resizable — Panes side by side or stacked with a line between them you can drag – sizes in percent, a smallest and largest size, panes that fold away, arrow keys, Home, End and Enter on the handle, a double-click to reset
 */
export declare const Resizable: React.FC<ResizableProps | (Partial<ResizableProps> & { demo: true })>;
export declare const ResizableRaw: React.FC<ResizableProps>;
export declare const ResizableDemo: React.FC<Partial<ResizableProps>>;

export default Resizable;
