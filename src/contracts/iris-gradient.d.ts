import * as React from "react";

export interface IrisGradientProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Iris Gradient — A soft, dreamy backdrop of folded colour drawn live in WebGL that keeps its colour evenly spread, with its own dark-mode version
 */
export declare const IrisGradient: React.FC<IrisGradientProps | (Partial<IrisGradientProps> & { demo: true })>;
export declare const IrisGradientRaw: React.FC<IrisGradientProps>;
export declare const IrisGradientDemo: React.FC<Partial<IrisGradientProps>>;

export default IrisGradient;
