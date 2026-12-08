import * as React from "react";

export interface AgentExecutionsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Executions — Every run of a team of agents as one waterfall on a shared timeline, with a side panel to approve, retry or follow each run
 */
export declare const AgentExecutions: React.FC<AgentExecutionsProps | (Partial<AgentExecutionsProps> & { demo: true })>;
export declare const AgentExecutionsRaw: React.FC<AgentExecutionsProps>;
export declare const AgentExecutionsDemo: React.FC<Partial<AgentExecutionsProps>>;

export default AgentExecutions;
