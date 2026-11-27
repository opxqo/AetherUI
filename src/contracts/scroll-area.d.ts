import * as React from "react";

export interface ScrollAreaProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Scroll Area — A box that scrolls the browser's own way with a slim scrollbar of its own – it shows on hover and while scrolling, a draggable thumb, up and down or sideways, soft fades where there is more
 */
export declare const ScrollArea: React.FC<ScrollAreaProps | (Partial<ScrollAreaProps> & { demo: true })>;
export declare const ScrollAreaRaw: React.FC<ScrollAreaProps>;
export declare const ScrollAreaDemo: React.FC<Partial<ScrollAreaProps>>;

export default ScrollArea;
