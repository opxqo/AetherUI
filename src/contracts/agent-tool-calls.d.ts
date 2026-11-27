import * as React from "react";

export interface AgentToolCallsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Tool Calls — One agent and the tools it can call, as an org chart – see which one it calls right now, solve what failed, pause or connect tools, and every call below with what went in and came back
 */
export declare const AgentToolCalls: React.FC<AgentToolCallsProps | (Partial<AgentToolCallsProps> & { demo: true })>;
export declare const AgentToolCallsRaw: React.FC<AgentToolCallsProps>;
export declare const AgentToolCallsDemo: React.FC<Partial<AgentToolCallsProps>>;

export default AgentToolCalls;
