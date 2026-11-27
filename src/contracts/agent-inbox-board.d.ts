import * as React from "react";

export interface AgentInboxBoardProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Inbox Board — Every background task your agents work on, as a board – Needs you, Running, Done – with cards that open on the right to approve, retry or open, and glide to their new column when their state changes
 */
export declare const AgentInboxBoard: React.FC<AgentInboxBoardProps | (Partial<AgentInboxBoardProps> & { demo: true })>;
export declare const AgentInboxBoardRaw: React.FC<AgentInboxBoardProps>;
export declare const AgentInboxBoardDemo: React.FC<Partial<AgentInboxBoardProps>>;

export default AgentInboxBoard;
