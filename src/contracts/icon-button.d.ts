import * as React from "react";

export interface IconButtonProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Icon Button — A square button that is only an icon – ghost, outlined or solid, two sizes, a pressed state for toggles and its label as the tooltip
 */
export declare const IconButton: React.FC<IconButtonProps | (Partial<IconButtonProps> & { demo: true })>;
export declare const IconButtonRaw: React.FC<IconButtonProps>;
export declare const IconButtonDemo: React.FC<Partial<IconButtonProps>>;

export default IconButton;
