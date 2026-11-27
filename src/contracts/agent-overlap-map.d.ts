import * as React from "react";

export interface AgentOverlapMapProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Overlap Map — Where the work of people's AI agents collides – every agent a small chip with its own pixel mark and whose agent it is, every open conflict a colored badge in the middle with a curve running in from each agent it involves. Red needs a decision, amber is a heads-up, grey dashed is minor. Point at a conflict or an agent and what belongs to it stays while the rest fades back; click one and a card opens with who and what it's tangled up in; whoever collides with no one is listed as in sync
 */
export declare const AgentOverlapMap: React.FC<AgentOverlapMapProps | (Partial<AgentOverlapMapProps> & { demo: true })>;
export declare const AgentOverlapMapRaw: React.FC<AgentOverlapMapProps>;
export declare const AgentOverlapMapDemo: React.FC<Partial<AgentOverlapMapProps>>;

export default AgentOverlapMap;
