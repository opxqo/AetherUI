import * as React from "react";

export interface CodeBlockProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Code Block — Code to read and copy – a header with the file name or language and a copy button, line numbers, highlighted lines, long lines that scroll inside and a small built-in colorizer
 */
export declare const CodeBlock: React.FC<CodeBlockProps | (Partial<CodeBlockProps> & { demo: true })>;
export declare const CodeBlockRaw: React.FC<CodeBlockProps>;
export declare const CodeBlockDemo: React.FC<Partial<CodeBlockProps>>;

export default CodeBlock;
