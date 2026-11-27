import * as React from "react";

export interface ColorPickerProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Color Picker — A swatch button that opens a color card – saturation and brightness, hue and optional opacity by drag or arrows, a hex field that also reads rgb(), named presets, a hex string as the value
 */
export declare const ColorPicker: React.FC<ColorPickerProps | (Partial<ColorPickerProps> & { demo: true })>;
export declare const ColorPickerRaw: React.FC<ColorPickerProps>;
export declare const ColorPickerDemo: React.FC<Partial<ColorPickerProps>>;

export default ColorPicker;
