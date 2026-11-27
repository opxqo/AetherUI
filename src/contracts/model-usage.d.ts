import * as React from "react";

export interface ModelUsageProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Model Usage — How much each AI company's models were used – one stacked bar per company in its color with a segment per model, the most used darkest and the rest lighter shades; point at a bar for its models and their share. The period's total and change on top with tokens, cost and requests to switch between, and below what it all went into – search, analyze, code, test – across every model, or just the company you point at
 */
export declare const ModelUsage: React.FC<ModelUsageProps | (Partial<ModelUsageProps> & { demo: true })>;
export declare const ModelUsageRaw: React.FC<ModelUsageProps>;
export declare const ModelUsageDemo: React.FC<Partial<ModelUsageProps>>;

export default ModelUsage;
