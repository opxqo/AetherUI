import * as React from "react";

export interface RatingProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Rating — Stars or thumbs up and down for an AI answer – hover previews, a press sets it and a second press clears it, arrows in one tab stop, read-only with halves ("4.5 out of 5")
 */
export declare const Rating: React.FC<RatingProps | (Partial<RatingProps> & { demo: true })>;
export declare const RatingRaw: React.FC<RatingProps>;
export declare const RatingDemo: React.FC<Partial<RatingProps>>;

export default Rating;
