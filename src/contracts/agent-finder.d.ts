import * as React from "react";

export interface AgentFinderProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Finder — A multi-agent run as a macOS Finder window – every agent a blue Mac folder with its pixel mark stamped on the front, every tool call a Mac document with the tool's logo on it. Double-click a folder to see its subagents and documents; Space opens Quick Look with what the tool was sent and what came back. Icons or a list with disclosure triangles, Finder tags for the status, a thin iCloud-style progress bar under running agents, and a preview of the selection with model, tokens and cost. Icons drag anywhere and stay there; a right-click opens a menu to pause, restart, duplicate or retry
 */
export declare const AgentFinder: React.FC<AgentFinderProps | (Partial<AgentFinderProps> & { demo: true })>;
export declare const AgentFinderRaw: React.FC<AgentFinderProps>;
export declare const AgentFinderDemo: React.FC<Partial<AgentFinderProps>>;

export default AgentFinder;
