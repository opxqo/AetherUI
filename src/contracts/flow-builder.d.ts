import * as React from "react";

export interface FlowBuilderProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Flow Builder — An automation drawn as a top-down flow you build in place – a + on every line adds a step, If / else forks into named paths, steps move and come back with Undo, and a test run sends a light down the line into the step that's working
 */
export declare const FlowBuilder: React.FC<FlowBuilderProps | (Partial<FlowBuilderProps> & { demo: true })>;
export declare const FlowBuilderRaw: React.FC<FlowBuilderProps>;
export declare const FlowBuilderDemo: React.FC<Partial<FlowBuilderProps>>;

export default FlowBuilder;
