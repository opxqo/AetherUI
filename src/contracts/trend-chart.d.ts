import * as React from "react";

export interface TrendChartProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Trend Chart — The chart on its own for any card or layout – line, area, bars or a sparkline from the same data, with a tooltip, this period against the last, and charts that follow the same day together
 */
export declare const TrendChart: React.FC<TrendChartProps | (Partial<TrendChartProps> & { demo: true })>;
export declare const TrendChartRaw: React.FC<TrendChartProps>;
export declare const TrendChartDemo: React.FC<Partial<TrendChartProps>>;

export default TrendChart;
