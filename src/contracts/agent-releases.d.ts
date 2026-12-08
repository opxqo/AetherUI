import * as React from "react";

export interface AgentReleasesProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Releases — A new agent version rolling out step by step, side by side with the one it replaces, with gates that hold it back and the prompt diff of every release
 */
export declare const AgentReleases: React.FC<AgentReleasesProps | (Partial<AgentReleasesProps> & { demo: true })>;
export declare const AgentReleasesRaw: React.FC<AgentReleasesProps>;
export declare const AgentReleasesDemo: React.FC<Partial<AgentReleasesProps>>;

export default AgentReleases;
