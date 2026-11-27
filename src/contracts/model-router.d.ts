import * as React from "react";

export interface ModelRouterProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Model Router — How a gateway splits its traffic across AI models – requests run as streaks of light from the gateway into each model's line, the line as wide as its share. The blended cost per 1K tokens on top and how it compares to what's live; pick Cost, Balanced or Quality and the split changes, the lines widen and narrow and the numbers roll. Every route below with share, p95 latency and price, a fallback to retry on another model, and Deploy
 */
export declare const ModelRouter: React.FC<ModelRouterProps | (Partial<ModelRouterProps> & { demo: true })>;
export declare const ModelRouterRaw: React.FC<ModelRouterProps>;
export declare const ModelRouterDemo: React.FC<Partial<ModelRouterProps>>;

export default ModelRouter;
