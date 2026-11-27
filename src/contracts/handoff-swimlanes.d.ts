import * as React from "react";

export interface HandoffSwimlanesProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Handoff Swimlanes — Who does what in an agent run, and where the work changes hands – a process diagram with a lane for you, every agent and every tool. Each task is a box in the lane of whoever does it, a handoff an arrow to the next one, an approval a diamond; done boxes are quiet, the running one shimmers in its agent's color, waiting is amber, failed is red, and a light runs along every handoff that's happening now. Click a box, a diamond or a lane and its card opens – an approval waiting for you can be approved right there
 */
export declare const HandoffSwimlanes: React.FC<HandoffSwimlanesProps | (Partial<HandoffSwimlanesProps> & { demo: true })>;
export declare const HandoffSwimlanesRaw: React.FC<HandoffSwimlanesProps>;
export declare const HandoffSwimlanesDemo: React.FC<Partial<HandoffSwimlanesProps>>;

export default HandoffSwimlanes;
