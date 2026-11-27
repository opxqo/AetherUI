import * as React from "react";

export interface ContextCompactionProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Context Compaction — An agent's context window filling up and being compacted. A bar on top is the window – every entry a slice as wide as its tokens, in the color of its kind, with a dashed mark where it compacts on its own; under it the entries in order: system prompt, tools, what you wrote, what the agent said, tool results, files. While it compacts, the entries that go shimmer, then fold into one summary row – the rows slide up into it, their slices squeeze together and shrink to the summary's size, and the numbers drop with them. Point at a row or a slice and the other lights up; Compact now does it by hand
 */
export declare const ContextCompaction: React.FC<ContextCompactionProps | (Partial<ContextCompactionProps> & { demo: true })>;
export declare const ContextCompactionRaw: React.FC<ContextCompactionProps>;
export declare const ContextCompactionDemo: React.FC<Partial<ContextCompactionProps>>;

export default ContextCompaction;
