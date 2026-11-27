import * as React from "react";

export interface AgentOrgChartProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Org Chart — An org chart of people and AI agents. People are cards with a photo, a name, a role and the agents they own; agents a card with their twinkling pixel mark, the model with its maker's logo and the logos of the tools they use. Reporting lines run from a hollow dot to an arrowhead, measured from the layout. Status stays quiet – Working shimmers, waiting is amber. An escalation travels up the lines as a light to the person who owns the agent, where it waits with Reply and Approve. Point at a card and its chain up to the top comes forward; click it for the details
 */
export declare const AgentOrgChart: React.FC<AgentOrgChartProps | (Partial<AgentOrgChartProps> & { demo: true })>;
export declare const AgentOrgChartRaw: React.FC<AgentOrgChartProps>;
export declare const AgentOrgChartDemo: React.FC<Partial<AgentOrgChartProps>>;

export default AgentOrgChart;
