import * as React from "react";

export interface RateLimitPlannerProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Rate Limit Planner — Plan when your agents run so they stay under the API's rate limit – the day's load as a line chart, one row per agent run to drag; Spread out lowers the peak, the overflow is hatched in red
 */
export declare const RateLimitPlanner: React.FC<RateLimitPlannerProps | (Partial<RateLimitPlannerProps> & { demo: true })>;
export declare const RateLimitPlannerRaw: React.FC<RateLimitPlannerProps>;
export declare const RateLimitPlannerDemo: React.FC<Partial<RateLimitPlannerProps>>;

export default RateLimitPlanner;
