import * as React from "react";

export interface PopoverProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Popover — A small floating card attached to its trigger – a title and quiet line, any content, flips to stay on screen, closes on a press outside or Escape and hands the focus back
 */
export declare const Popover: React.FC<PopoverProps | (Partial<PopoverProps> & { demo: true })>;
export declare const PopoverRaw: React.FC<PopoverProps>;
export declare const PopoverDemo: React.FC<Partial<PopoverProps>>;

export default Popover;
