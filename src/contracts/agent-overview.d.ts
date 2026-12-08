import * as React from "react";

export interface AgentOverviewProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Overview — One agent's dashboard from the six agent chart cards – what it did, what it costs, how fast it is, what it's doing now and when it runs next
 */
export declare const AgentOverview: React.FC<AgentOverviewProps | (Partial<AgentOverviewProps> & { demo: true })>;
export declare const AgentOverviewRaw: React.FC<AgentOverviewProps>;
export declare const AgentOverviewDemo: React.FC<Partial<AgentOverviewProps>>;

export default AgentOverview;
