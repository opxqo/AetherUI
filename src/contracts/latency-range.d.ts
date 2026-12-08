import * as React from "react";

export interface LatencyRangeProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Latency Range — How fast an agent answers, hour by hour, like a blood-pressure chart – every hour as a bar from p50 to p95, pink above the target, the latest large and in blue
 */
export declare const LatencyRange: React.FC<LatencyRangeProps | (Partial<LatencyRangeProps> & { demo: true })>;
export declare const LatencyRangeRaw: React.FC<LatencyRangeProps>;
export declare const LatencyRangeDemo: React.FC<Partial<LatencyRangeProps>>;

export default LatencyRange;
