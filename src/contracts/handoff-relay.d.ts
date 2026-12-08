import * as React from "react";

export interface HandoffRelayProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Handoff Relay — One task passed from agent to agent like a baton, played back live – every agent a tile with its pixel mark that fills in as the baton travels, and a log of the run
 */
export declare const HandoffRelay: React.FC<HandoffRelayProps | (Partial<HandoffRelayProps> & { demo: true })>;
export declare const HandoffRelayRaw: React.FC<HandoffRelayProps>;
export declare const HandoffRelayDemo: React.FC<Partial<HandoffRelayProps>>;

export default HandoffRelay;
