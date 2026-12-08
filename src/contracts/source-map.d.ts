import * as React from "react";

export interface SourceMapProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Source Map — What a model pulled out of a document, with a line from every typed field to the words it came from – and "Not in input" where it would otherwise have to guess
 */
export declare const SourceMap: React.FC<SourceMapProps | (Partial<SourceMapProps> & { demo: true })>;
export declare const SourceMapRaw: React.FC<SourceMapProps>;
export declare const SourceMapDemo: React.FC<Partial<SourceMapProps>>;

export default SourceMap;
