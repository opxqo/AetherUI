import * as React from "react";

export interface RunTransitProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Run Transit — An agent carrying a job from one place to another like a flight on its way – where it comes from, where it goes, the time left and a bar its pixel mark rides on
 */
export declare const RunTransit: React.FC<RunTransitProps | (Partial<RunTransitProps> & { demo: true })>;
export declare const RunTransitRaw: React.FC<RunTransitProps>;
export declare const RunTransitDemo: React.FC<Partial<RunTransitProps>>;

export default RunTransit;
