import * as React from "react";

export interface RunWindowProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Run Window — When an agent may run, as a block on a time ruler with its pixel mark and a thin line for now – drag the window or its grips to move it
 */
export declare const RunWindow: React.FC<RunWindowProps | (Partial<RunWindowProps> & { demo: true })>;
export declare const RunWindowRaw: React.FC<RunWindowProps>;
export declare const RunWindowDemo: React.FC<Partial<RunWindowProps>>;

export default RunWindow;
