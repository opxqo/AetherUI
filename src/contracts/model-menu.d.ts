import * as React from "react";

export interface ModelMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Model Menu — A model picker – DeepSeek, GPT, Claude, Gemini and more with their marks, a pink band gliding to the picked one, its right edge and foot fading into the page
 */
export declare const ModelMenu: React.FC<ModelMenuProps | (Partial<ModelMenuProps> & { demo: true })>;
export declare const ModelMenuRaw: React.FC<ModelMenuProps>;
export declare const ModelMenuDemo: React.FC<Partial<ModelMenuProps>>;

export default ModelMenu;
