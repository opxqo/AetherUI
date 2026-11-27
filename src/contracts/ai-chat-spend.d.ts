import * as React from "react";

export interface AIChatSpendProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * AI Chat / Spend Planner — A chat about what AI costs you – spend by provider and model, the weekly trend, and a plan to play with: move three levers and the savings and the six-month forecast follow; drag across a line or click a bar to ask about just that part
 */
export declare const AIChatSpend: React.FC<AIChatSpendProps | (Partial<AIChatSpendProps> & { demo: true })>;
export declare const AIChatSpendRaw: React.FC<AIChatSpendProps>;
export declare const AIChatSpendDemo: React.FC<Partial<AIChatSpendProps>>;

export default AIChatSpend;
