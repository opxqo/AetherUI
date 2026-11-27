import * as React from "react";

export interface DecisionTableProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Decision Table — An agent deciding by a DMN decision table – the request on top with its values, the rules below with inputs and outputs on either side of a quiet divider and the hit policy in the corner. When a request comes in, the agent checks the rules row by row: every cell ticks or crosses, the value being checked lights up in the request, rules that fail fade back, and the rule that matches lights up with its outputs – what it decides and where the request goes next. Click a rule for every condition against the request
 */
export declare const DecisionTable: React.FC<DecisionTableProps | (Partial<DecisionTableProps> & { demo: true })>;
export declare const DecisionTableRaw: React.FC<DecisionTableProps>;
export declare const DecisionTableDemo: React.FC<Partial<DecisionTableProps>>;

export default DecisionTable;
