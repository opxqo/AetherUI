import * as React from "react";

export interface PromptHistoryProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Prompt History — A chat's prompts on a rail like git – edit any of them and a new version branches out right there, while the one you left fades back but stays
 */
export declare const PromptHistory: React.FC<PromptHistoryProps | (Partial<PromptHistoryProps> & { demo: true })>;
export declare const PromptHistoryRaw: React.FC<PromptHistoryProps>;
export declare const PromptHistoryDemo: React.FC<Partial<PromptHistoryProps>>;

export default PromptHistory;
