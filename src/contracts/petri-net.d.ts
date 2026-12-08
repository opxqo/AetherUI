import * as React from "react";

export interface PetriNetProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Petri Net — Agents working in parallel and waiting on each other, as a Petri net – tokens in places, steps that fire only when every input is ready, a person's step waiting for approval
 */
export declare const PetriNet: React.FC<PetriNetProps | (Partial<PetriNetProps> & { demo: true })>;
export declare const PetriNetRaw: React.FC<PetriNetProps>;
export declare const PetriNetDemo: React.FC<Partial<PetriNetProps>>;

export default PetriNet;
