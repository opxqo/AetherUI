import * as React from "react";

export interface PromptExplorerProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * AI Search / Prompt Explorer — What people ask AI assistants – type a prompt on a soft gradient hero and see related searches with their volume, analyse them, and browse popular and trending keywords
 */
export declare const PromptExplorer: React.FC<PromptExplorerProps | (Partial<PromptExplorerProps> & { demo: true })>;
export declare const PromptExplorerRaw: React.FC<PromptExplorerProps>;
export declare const PromptExplorerDemo: React.FC<Partial<PromptExplorerProps>>;

export default PromptExplorer;
