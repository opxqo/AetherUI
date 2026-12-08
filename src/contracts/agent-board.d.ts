import * as React from "react";

export interface AgentBoardProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Board — Every agent you run, the projects they work on and what comes out of it on one board – a line for who worked where, and sign-offs waiting for you in red
 */
export declare const AgentBoard: React.FC<AgentBoardProps | (Partial<AgentBoardProps> & { demo: true })>;
export declare const AgentBoardRaw: React.FC<AgentBoardProps>;
export declare const AgentBoardDemo: React.FC<Partial<AgentBoardProps>>;

export default AgentBoard;
