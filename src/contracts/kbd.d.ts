import * as React from "react";

export interface KbdComponentProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Kbd — A key chip for shortcuts – one key or a combo in one chip, ⌘ on a Mac and Ctrl elsewhere from a single mod key, spelled out for screen readers
 */
export declare const KbdComponent: React.FC<KbdComponentProps | (Partial<KbdComponentProps> & { demo: true })>;
export declare const KbdComponentRaw: React.FC<KbdComponentProps>;
export declare const KbdComponentDemo: React.FC<Partial<KbdComponentProps>>;

export default KbdComponent;
