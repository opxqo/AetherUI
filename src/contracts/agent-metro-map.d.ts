import * as React from "react";

export interface AgentMetroMapProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Metro Map — A multi-agent run drawn as a metro map – every agent a line in its own color, every step a station, and where agents hand work over their lines meet at an interchange. Lines run straight and bend at 45°; each agent rides its line as a small white train with its pixel mark, the stretch behind it solid, the stretch ahead faint – when it moves on, the train glides to the next station, the line fills in behind it and a light runs ahead. A station waiting for you turns amber and can be approved in its card. The lines are listed on top with their model's logo; point at a line or a station and it comes forward, click one and its card opens
 */
export declare const AgentMetroMap: React.FC<AgentMetroMapProps | (Partial<AgentMetroMapProps> & { demo: true })>;
export declare const AgentMetroMapRaw: React.FC<AgentMetroMapProps>;
export declare const AgentMetroMapDemo: React.FC<Partial<AgentMetroMapProps>>;

export default AgentMetroMap;
