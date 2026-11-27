import * as React from "react";

export interface AIChatRevenueProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * AI Chat / Revenue Analyst — A chat that answers with charts – ask about revenue and get KPI cards and a weekly line against last year, split it by region into stacked bars, or ask for a forecast with its likely range; charts draw themselves in as the answer arrives
 */
export declare const AIChatRevenue: React.FC<AIChatRevenueProps | (Partial<AIChatRevenueProps> & { demo: true })>;
export declare const AIChatRevenueRaw: React.FC<AIChatRevenueProps>;
export declare const AIChatRevenueDemo: React.FC<Partial<AIChatRevenueProps>>;

export default AIChatRevenue;
