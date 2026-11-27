import * as React from "react";

export interface HoverCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Hover Card — A preview of what a link or name points to – opens after a short rest of the pointer or on keyboard focus, stays while the pointer moves into it, never on touch, flips to stay on screen
 */
export declare const HoverCard: React.FC<HoverCardProps | (Partial<HoverCardProps> & { demo: true })>;
export declare const HoverCardRaw: React.FC<HoverCardProps>;
export declare const HoverCardDemo: React.FC<Partial<HoverCardProps>>;

export default HoverCard;
