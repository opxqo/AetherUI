import * as React from "react";

export interface AgentsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Agents — Your team of agents in one place – calm cards with each agent's pixel mark, role, status tag and the apps it may use, its model, runs and spend; an agent opens on the right with its runs, instructions, skills, apps and recent tasks, and New agent draws the mark as you type
 */
export declare const Agents: React.FC<AgentsProps | (Partial<AgentsProps> & { demo: true })>;
export declare const AgentsRaw: React.FC<AgentsProps>;
export declare const AgentsDemo: React.FC<Partial<AgentsProps>>;

export default Agents;
