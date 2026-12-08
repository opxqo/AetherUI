import * as React from "react";

export interface AgentActivityLogProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Activity Log — Everything an agent did on a run as a log you read like a story – sub-agents branch off on their own lanes and merge back in, questions wait right in the log
 */
export declare const AgentActivityLog: React.FC<AgentActivityLogProps | (Partial<AgentActivityLogProps> & { demo: true })>;
export declare const AgentActivityLogRaw: React.FC<AgentActivityLogProps>;
export declare const AgentActivityLogDemo: React.FC<Partial<AgentActivityLogProps>>;

export default AgentActivityLog;
