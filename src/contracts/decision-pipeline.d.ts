import * as React from "react";

export interface DecisionPipelineProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Decision Pipeline — One request through a chain of small, typed model calls – extract, check, infer, route – with each value travelling on the line to the next and what the run cost
 */
export declare const DecisionPipeline: React.FC<DecisionPipelineProps | (Partial<DecisionPipelineProps> & { demo: true })>;
export declare const DecisionPipelineRaw: React.FC<DecisionPipelineProps>;
export declare const DecisionPipelineDemo: React.FC<Partial<DecisionPipelineProps>>;

export default DecisionPipeline;
