import * as React from "react";

export interface AIChatAgentsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * AI Chat / Agent Run — A narrow chat beside the agents working on your prompt – watch each one's steps on a dot grid; when one gets stuck it says so in the chat and on its card, and you answer right there
 */
export declare const AIChatAgents: React.FC<AIChatAgentsProps | (Partial<AIChatAgentsProps> & { demo: true })>;
export declare const AIChatAgentsRaw: React.FC<AIChatAgentsProps>;
export declare const AIChatAgentsDemo: React.FC<Partial<AIChatAgentsProps>>;

export default AIChatAgents;
