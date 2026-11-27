import * as React from "react";

export interface ResponseStreamProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Response Stream — One agent answer through every state it goes through – words streaming in, stopped and continued from the exact word, failed and retried from there, done – with steer and queued messages above it
 */
export declare const ResponseStream: React.FC<ResponseStreamProps | (Partial<ResponseStreamProps> & { demo: true })>;
export declare const ResponseStreamRaw: React.FC<ResponseStreamProps>;
export declare const ResponseStreamDemo: React.FC<Partial<ResponseStreamProps>>;

export default ResponseStream;
