import * as React from "react";

export interface DatePickerProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Date Picker — Pick one day in the Text Field's look – a month in a small card, today marked, days outside min and max or ruled out stay visible, full keyboard control and the locale's own week
 */
export declare const DatePicker: React.FC<DatePickerProps | (Partial<DatePickerProps> & { demo: true })>;
export declare const DatePickerRaw: React.FC<DatePickerProps>;
export declare const DatePickerDemo: React.FC<Partial<DatePickerProps>>;

export default DatePicker;
