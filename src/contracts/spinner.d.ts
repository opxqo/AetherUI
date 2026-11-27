import * as React from "react";

export interface SpinnerProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Spinner — A small turning arc for work that runs right now – a faint ring in the text color, any size, inside a button or a status row, announced only when it has a label
 */
export declare const Spinner: React.FC<SpinnerProps | (Partial<SpinnerProps> & { demo: true })>;
export declare const SpinnerRaw: React.FC<SpinnerProps>;
export declare const SpinnerDemo: React.FC<Partial<SpinnerProps>>;

export default Spinner;
