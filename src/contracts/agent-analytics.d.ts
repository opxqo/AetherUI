import * as React from "react";

export interface AgentAnalyticsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Model Usage — How a project's agents use AI models – runs, success rate and tokens in one strip, tokens by model as a line per model, and every model as a row with its share, cost and last run
 */
export declare const AgentAnalytics: React.FC<AgentAnalyticsProps | (Partial<AgentAnalyticsProps> & { demo: true })>;
export declare const AgentAnalyticsRaw: React.FC<AgentAnalyticsProps>;
export declare const AgentAnalyticsDemo: React.FC<Partial<AgentAnalyticsProps>>;

export default AgentAnalytics;
