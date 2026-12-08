import * as React from "react";

export interface AgentLoopProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Loop — A run of agents working in steps – Plan, Build, QA, Review, Security – as a row of cards, with every time the run went back drawn as a counted arc underneath
 */
export declare const AgentLoop: React.FC<AgentLoopProps | (Partial<AgentLoopProps> & { demo: true })>;
export declare const AgentLoopRaw: React.FC<AgentLoopProps>;
export declare const AgentLoopDemo: React.FC<Partial<AgentLoopProps>>;

export default AgentLoop;
