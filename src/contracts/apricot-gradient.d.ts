import * as React from "react";

export interface ApricotGradientProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Apricot Gradient — A warm, glowing backdrop of folded colour drawn live in WebGL that keeps its colour evenly spread, with its own dark-mode version
 */
export declare const ApricotGradient: React.FC<ApricotGradientProps | (Partial<ApricotGradientProps> & { demo: true })>;
export declare const ApricotGradientRaw: React.FC<ApricotGradientProps>;
export declare const ApricotGradientDemo: React.FC<Partial<ApricotGradientProps>>;

export default ApricotGradient;
