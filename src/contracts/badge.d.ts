import * as React from "react";

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Badge — A small status label that carries the color – six soft tones, a leading dot or icon, a live dot that pulses while something runs and a round count up to 99+
 */
export declare const Badge: React.FC<BadgeProps | (Partial<BadgeProps> & { demo: true })>;
export declare const BadgeRaw: React.FC<BadgeProps>;
export declare const BadgeDemo: React.FC<Partial<BadgeProps>>;

export default Badge;
