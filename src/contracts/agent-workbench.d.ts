import * as React from "react";

export interface AgentWorkbenchProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Workbench — One agent at work: the person who asked on the left with their message, the agent in the middle with a work area showing what it does right now, the files it was given on the right under a macOS folder, and its tools below as cards with what each may do and what it did last – joined by soft rounded connectors, with a light running along the one in use
 */
export declare const AgentWorkbench: React.FC<AgentWorkbenchProps | (Partial<AgentWorkbenchProps> & { demo: true })>;
export declare const AgentWorkbenchRaw: React.FC<AgentWorkbenchProps>;
export declare const AgentWorkbenchDemo: React.FC<Partial<AgentWorkbenchProps>>;

export default AgentWorkbench;
