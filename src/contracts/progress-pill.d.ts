import * as React from "react";

export interface ProgressPillProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Progress Pill — An agent building a report as a slim pill – its pixel mark, the title and how far it is, the step it's on as a subtitle, a thin bar with a shimmer, a soft color glow beneath
 */
export declare const ProgressPill: React.FC<ProgressPillProps | (Partial<ProgressPillProps> & { demo: true })>;
export declare const ProgressPillRaw: React.FC<ProgressPillProps>;
export declare const ProgressPillDemo: React.FC<Partial<ProgressPillProps>>;

export default ProgressPill;
