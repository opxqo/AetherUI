import * as React from "react";

export interface AgentSequenceProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Sequence — One agent run as a sequence diagram – a column for you, every agent and every tool, and each message an arrow from one lifeline to the next: calls solid, replies dashed, every label a tag in its line's color, a bar on the lifeline while a participant works, parallel and retried messages in labelled frames; new messages draw themselves across with a light at the tip, and a click on a participant or a message opens its card
 */
export declare const AgentSequence: React.FC<AgentSequenceProps | (Partial<AgentSequenceProps> & { demo: true })>;
export declare const AgentSequenceRaw: React.FC<AgentSequenceProps>;
export declare const AgentSequenceDemo: React.FC<Partial<AgentSequenceProps>>;

export default AgentSequence;
