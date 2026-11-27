import * as React from "react";

export interface RunControlsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Run Controls — Every control a running agent needs, in one composer – stop it, resume from the word it stopped at, retry or dismiss, steer it mid-answer or queue what's next, with Chat or Act, permissions and how full the context is
 */
export declare const RunControls: React.FC<RunControlsProps | (Partial<RunControlsProps> & { demo: true })>;
export declare const RunControlsRaw: React.FC<RunControlsProps>;
export declare const RunControlsDemo: React.FC<Partial<RunControlsProps>>;

export default RunControls;
