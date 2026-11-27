import * as React from "react";

export interface NumberInputProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Number Input — A field for one number – − and + that repeat while held, arrow keys and Page Up / Down, min, max and step, a unit like tokens or %, formatted for the locale
 */
export declare const NumberInput: React.FC<NumberInputProps | (Partial<NumberInputProps> & { demo: true })>;
export declare const NumberInputRaw: React.FC<NumberInputProps>;
export declare const NumberInputDemo: React.FC<Partial<NumberInputProps>>;

export default NumberInput;
