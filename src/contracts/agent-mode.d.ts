import * as React from "react";

export interface AgentModeProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Mode — A close crop of a chat composer on a soft gradient, where a cursor comes over to switch on the Agent pill and the placeholder turns into a task
 */
export declare const AgentMode: React.FC<AgentModeProps | (Partial<AgentModeProps> & { demo: true })>;
export declare const AgentModeRaw: React.FC<AgentModeProps>;
export declare const AgentModeDemo: React.FC<Partial<AgentModeProps>>;

export default AgentMode;
