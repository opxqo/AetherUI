import * as React from "react";

export interface MeteringChartProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Metering Chart — Usage per day as soft gradient bars drifting from blue to lilac, with a live bar for today that keeps growing, a Real-time badge and rolling totals
 */
export declare const MeteringChart: React.FC<MeteringChartProps | (Partial<MeteringChartProps> & { demo: true })>;
export declare const MeteringChartRaw: React.FC<MeteringChartProps>;
export declare const MeteringChartDemo: React.FC<Partial<MeteringChartProps>>;

export default MeteringChart;
