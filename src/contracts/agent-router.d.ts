import * as React from "react";

export interface AgentRouterProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Router — A router agent sorting incoming requests to the agents that handle them – the request coming in on top, the router under it and the agents side by side at the bottom, each with its task queue below, all as Agent Crew's cards on its soft blue connectors – people sit off to the right, a fading line with a Human tag. A light runs into the router, which reads the request and settles on an agent with a confidence; the light runs on, the agent's card lights up in its color and the request drops into its queue. Unsure, it hands the request to a person. A click opens why it went where it went, with every agent's score and a way to send it elsewhere
 */
export declare const AgentRouter: React.FC<AgentRouterProps | (Partial<AgentRouterProps> & { demo: true })>;
export declare const AgentRouterRaw: React.FC<AgentRouterProps>;
export declare const AgentRouterDemo: React.FC<Partial<AgentRouterProps>>;

export default AgentRouter;
