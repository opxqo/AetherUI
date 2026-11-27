import * as React from "react";

export interface StatCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Stat Card — One number with its label, how it changed – green or red, lower can be better – and room for a chart below or beside it; numbers roll, the card can be a link
 */
export declare const StatCard: React.FC<StatCardProps | (Partial<StatCardProps> & { demo: true })>;
export declare const StatCardRaw: React.FC<StatCardProps>;
export declare const StatCardDemo: React.FC<Partial<StatCardProps>>;

export default StatCard;
