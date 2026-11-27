import * as React from "react";

export interface ToggleGroupProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Toggle Group — A row of toggle buttons – several on at once or one that can be cleared, labels or icons, a tray or separate chips, one tab stop with arrow keys
 */
export declare const ToggleGroup: React.FC<ToggleGroupProps | (Partial<ToggleGroupProps> & { demo: true })>;
export declare const ToggleGroupRaw: React.FC<ToggleGroupProps>;
export declare const ToggleGroupDemo: React.FC<Partial<ToggleGroupProps>>;

export default ToggleGroup;
