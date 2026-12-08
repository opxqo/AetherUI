import * as React from "react";

export interface AgentHandoffsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Run / Handoffs — One agent run as swimlanes – a lane per person, agent and tool, every handoff as an arrow and a row, approvals you decide right on the page
 */
export declare const AgentHandoffs: React.FC<AgentHandoffsProps | (Partial<AgentHandoffsProps> & { demo: true })>;
export declare const AgentHandoffsRaw: React.FC<AgentHandoffsProps>;
export declare const AgentHandoffsDemo: React.FC<Partial<AgentHandoffsProps>>;

export default AgentHandoffs;
