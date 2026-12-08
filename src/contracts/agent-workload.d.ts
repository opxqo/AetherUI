import * as React from "react";

export interface AgentWorkloadProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Workload — How busy every agent is, hour by hour – an activity map of each one's run limit with the hour now filling live, the busiest hour, the longest wait and every agent's load right now
 */
export declare const AgentWorkload: React.FC<AgentWorkloadProps | (Partial<AgentWorkloadProps> & { demo: true })>;
export declare const AgentWorkloadRaw: React.FC<AgentWorkloadProps>;
export declare const AgentWorkloadDemo: React.FC<Partial<AgentWorkloadProps>>;

export default AgentWorkload;
