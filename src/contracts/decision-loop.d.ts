import * as React from "react";

export interface DecisionLoopProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Decision Loop — How an AI decision becomes an action – the event, the model's typed choice and score, plain-code rules that tick or cross, then the action or a person, and back to learn
 */
export declare const DecisionLoop: React.FC<DecisionLoopProps | (Partial<DecisionLoopProps> & { demo: true })>;
export declare const DecisionLoopRaw: React.FC<DecisionLoopProps>;
export declare const DecisionLoopDemo: React.FC<Partial<DecisionLoopProps>>;

export default DecisionLoop;
