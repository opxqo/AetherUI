import * as React from "react";

export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Card — The card every screen is built from – header with title, quiet line and an action, content and a footer, the whole card a click target and a gray fill when selected
 */
export declare const Card: React.FC<CardProps | (Partial<CardProps> & { demo: true })>;
export declare const CardRaw: React.FC<CardProps>;
export declare const CardDemo: React.FC<Partial<CardProps>>;

export default Card;
