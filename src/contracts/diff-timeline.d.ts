import * as React from "react";

export interface DiffTimelineProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Diff Timeline — What an agent changed in a pull request, edit by edit – lines added and removed as two lines laid over each other, each file with its own diff bar as the agent reaches it, and every edit's diff on hover
 */
export declare const DiffTimeline: React.FC<DiffTimelineProps | (Partial<DiffTimelineProps> & { demo: true })>;
export declare const DiffTimelineRaw: React.FC<DiffTimelineProps>;
export declare const DiffTimelineDemo: React.FC<Partial<DiffTimelineProps>>;

export default DiffTimeline;
