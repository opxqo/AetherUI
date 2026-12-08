import * as React from "react";

export interface AgentStepInspectorProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Step Inspector — One step of an agent run opened up – what came in, what the agent did with each item and what went out, with Ask why and a re-run for the item that needs a fix
 */
export declare const AgentStepInspector: React.FC<AgentStepInspectorProps | (Partial<AgentStepInspectorProps> & { demo: true })>;
export declare const AgentStepInspectorRaw: React.FC<AgentStepInspectorProps>;
export declare const AgentStepInspectorDemo: React.FC<Partial<AgentStepInspectorProps>>;

export default AgentStepInspector;
