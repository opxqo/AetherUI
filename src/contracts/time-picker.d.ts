import * as React from "react";

export interface TimePickerProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Time Picker — A time of day you type or pick – a list every few minutes with a gliding highlight, 12 or 24 hours by locale, min and max, and typing that understands 930, 9:30 pm or 21.30
 */
export declare const TimePicker: React.FC<TimePickerProps | (Partial<TimePickerProps> & { demo: true })>;
export declare const TimePickerRaw: React.FC<TimePickerProps>;
export declare const TimePickerDemo: React.FC<Partial<TimePickerProps>>;

export default TimePicker;
