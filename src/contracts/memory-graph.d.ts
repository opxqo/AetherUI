import * as React from "react";

export interface MemoryGraphProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Memory Graph — An agent in the middle with what it remembers and the tools it can reach in a ring around it – every memory a card with the file, chat or email it came from and that app's logo, every tool with what it may do and where, joined by Agent Tree's rounded connectors; a light runs out to each tool it uses and in from a tool through the agent to what it learns, lighting the card up with a Gradient Floor; switch anything off, forget a memory, or click the agent to drop in a file or connect a tool
 */
export declare const MemoryGraph: React.FC<MemoryGraphProps | (Partial<MemoryGraphProps> & { demo: true })>;
export declare const MemoryGraphRaw: React.FC<MemoryGraphProps>;
export declare const MemoryGraphDemo: React.FC<Partial<MemoryGraphProps>>;

export default MemoryGraph;
