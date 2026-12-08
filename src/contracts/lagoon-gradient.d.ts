import * as React from "react";

export interface LagoonGradientProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Lagoon Gradient — A calm, watery backdrop of folded colour drawn live in WebGL that keeps its colour evenly spread, with its own dark-mode version
 */
export declare const LagoonGradient: React.FC<LagoonGradientProps | (Partial<LagoonGradientProps> & { demo: true })>;
export declare const LagoonGradientRaw: React.FC<LagoonGradientProps>;
export declare const LagoonGradientDemo: React.FC<Partial<LagoonGradientProps>>;

export default LagoonGradient;
