import * as React from "react";

export interface AgentCrewProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Crew — A lead and its sub-agents as one live tree of cards – every agent stays on screen; each card says what the agent does right now, how full its context is, its tools and the last thing it was handed, and handoffs run as a light along Agent Tree's rounded connectors and light up the card they reach; a click on a card opens its task, model, usage and tools with actions to steer it, and a switcher swaps between projects
 */
export declare const AgentCrew: React.FC<AgentCrewProps | (Partial<AgentCrewProps> & { demo: true })>;
export declare const AgentCrewRaw: React.FC<AgentCrewProps>;
export declare const AgentCrewDemo: React.FC<Partial<AgentCrewProps>>;

export default AgentCrew;
