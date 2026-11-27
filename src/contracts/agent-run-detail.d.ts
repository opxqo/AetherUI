import * as React from "react";

export interface AgentRunDetailProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Run Detail — One agent run, step by step – thinking, tool calls with their app's logo, sub-agents and failures as tinted bars on one time axis that grow while it runs, live time, cost and tokens on top, and each step on the right with what went in and what came out
 */
export declare const AgentRunDetail: React.FC<AgentRunDetailProps | (Partial<AgentRunDetailProps> & { demo: true })>;
export declare const AgentRunDetailRaw: React.FC<AgentRunDetailProps>;
export declare const AgentRunDetailDemo: React.FC<Partial<AgentRunDetailProps>>;

export default AgentRunDetail;
