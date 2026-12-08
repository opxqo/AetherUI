import * as React from "react";

export interface TokenBudgetProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Token Budget — How many tokens an agent's runs take against a limit – the average per run large, every run as a bar in its model's color, the part above the limit in pink
 */
export declare const TokenBudget: React.FC<TokenBudgetProps | (Partial<TokenBudgetProps> & { demo: true })>;
export declare const TokenBudgetRaw: React.FC<TokenBudgetProps>;
export declare const TokenBudgetDemo: React.FC<Partial<TokenBudgetProps>>;

export default TokenBudget;
