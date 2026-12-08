import * as React from "react";

export interface AgentInvestigationProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Investigation — A team of agents looking into an incident – the run as branches that fork and join, every step to open, and what they found with the fix to approve
 */
export declare const AgentInvestigation: React.FC<AgentInvestigationProps | (Partial<AgentInvestigationProps> & { demo: true })>;
export declare const AgentInvestigationRaw: React.FC<AgentInvestigationProps>;
export declare const AgentInvestigationDemo: React.FC<Partial<AgentInvestigationProps>>;

export default AgentInvestigation;
