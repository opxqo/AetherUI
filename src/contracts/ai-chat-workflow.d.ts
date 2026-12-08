import * as React from "react";

export interface AIChatWorkflowProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * AI Chat / Workflow Builder — A chat that builds your automation on a canvas beside it – it tests each step with sample rows, fixes what breaks and asks before it touches real data
 */
export declare const AIChatWorkflow: React.FC<AIChatWorkflowProps | (Partial<AIChatWorkflowProps> & { demo: true })>;
export declare const AIChatWorkflowRaw: React.FC<AIChatWorkflowProps>;
export declare const AIChatWorkflowDemo: React.FC<Partial<AIChatWorkflowProps>>;

export default AIChatWorkflow;
