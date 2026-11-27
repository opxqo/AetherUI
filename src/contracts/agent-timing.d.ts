import * as React from "react";

export interface AgentTimingProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Timing — An agent run as a timing diagram – time runs left to right, you and every agent a row with its own signal line. Idle it rests on the baseline, thinking it steps up a little, calling a tool all the way up with the tool's name under the line, waiting on you a dashed amber step – one line per row, rounded where it steps and gliding to each new level, a soft fill under it fading down, so steps that touch flow into each other. The step still running ends in a softly pulsing dot on the now line, and beside every name stands what it does right now. Hand-offs are dashed lines straight to the other row, drawn in as they happen, with a small white dot where they land. Point at a step or a hand-off for what it was, when and how long
 */
export declare const AgentTiming: React.FC<AgentTimingProps | (Partial<AgentTimingProps> & { demo: true })>;
export declare const AgentTimingRaw: React.FC<AgentTimingProps>;
export declare const AgentTimingDemo: React.FC<Partial<AgentTimingProps>>;

export default AgentTiming;
