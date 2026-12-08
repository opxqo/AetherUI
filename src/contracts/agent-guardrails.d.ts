import * as React from "react";

export interface AgentGuardrailsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Guardrails — The rules a team of agents has to keep, with every catch landing live in a one-minute lane and the ones that need you approved right from the side panel
 */
export declare const AgentGuardrails: React.FC<AgentGuardrailsProps | (Partial<AgentGuardrailsProps> & { demo: true })>;
export declare const AgentGuardrailsRaw: React.FC<AgentGuardrailsProps>;
export declare const AgentGuardrailsDemo: React.FC<Partial<AgentGuardrailsProps>>;

export default AgentGuardrails;
