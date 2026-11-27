import * as React from "react";

export interface FormFieldProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Form Field — The frame around any control – label with a required mark or Optional, a hint, an error in its place and a count, all wired up with ids and aria
 */
export declare const FormField: React.FC<FormFieldProps | (Partial<FormFieldProps> & { demo: true })>;
export declare const FormFieldRaw: React.FC<FormFieldProps>;
export declare const FormFieldDemo: React.FC<Partial<FormFieldProps>>;

export default FormField;
