import * as React from "react";

export interface ToolActivityProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Tool Activity — Which tools an agent used, day by day, as a field of dots – each lights up in its tool's color, the stronger the busier, with today's calls and the total on top
 */
export declare const ToolActivity: React.FC<ToolActivityProps | (Partial<ToolActivityProps> & { demo: true })>;
export declare const ToolActivityRaw: React.FC<ToolActivityProps>;
export declare const ToolActivityDemo: React.FC<Partial<ToolActivityProps>>;

export default ToolActivity;
