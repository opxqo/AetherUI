import * as React from "react";

export interface AgentTimeSplitProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Time Split — Where an agent's time went – working, tool calls, waiting on you and idle – as a strip of thin ticks under the total, with every part's time and share below
 */
export declare const AgentTimeSplit: React.FC<AgentTimeSplitProps | (Partial<AgentTimeSplitProps> & { demo: true })>;
export declare const AgentTimeSplitRaw: React.FC<AgentTimeSplitProps>;
export declare const AgentTimeSplitDemo: React.FC<Partial<AgentTimeSplitProps>>;

export default AgentTimeSplit;
