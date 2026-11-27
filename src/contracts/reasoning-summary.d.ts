import * as React from "react";

export interface ReasoningSummaryProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Reasoning Summary — How an agent spent its time on one answer, in one small card – the agent's pixel mark twinkling while it reasons and the time counting, a bar with a segment per step in its kind's color, the running one growing with a sheen, the time per kind with its icon, and the models that took part with how hard they thought – click one for its provider, tokens and cost. Point at a kind, model or segment and what belongs with it stays clear; the sources it searched and every step open below
 */
export declare const ReasoningSummary: React.FC<ReasoningSummaryProps | (Partial<ReasoningSummaryProps> & { demo: true })>;
export declare const ReasoningSummaryRaw: React.FC<ReasoningSummaryProps>;
export declare const ReasoningSummaryDemo: React.FC<Partial<ReasoningSummaryProps>>;

export default ReasoningSummary;
