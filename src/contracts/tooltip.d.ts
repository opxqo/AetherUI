import * as React from "react";

export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Tooltip — A small dark label for one control – shows on hover after a short wait and at once under keyboard focus, neighbours follow instantly, an optional shortcut inside, flips to stay on screen
 */
export declare const Tooltip: React.FC<TooltipProps | (Partial<TooltipProps> & { demo: true })>;
export declare const TooltipRaw: React.FC<TooltipProps>;
export declare const TooltipDemo: React.FC<Partial<TooltipProps>>;

export default Tooltip;
