import * as React from "react";

export interface CaseModelProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Case Model — An open case worked by agents and people as a CMMN case plan – stages, tasks that start once their entry criterion holds, optional tasks someone has to plan, milestones
 */
export declare const CaseModel: React.FC<CaseModelProps | (Partial<CaseModelProps> & { demo: true })>;
export declare const CaseModelRaw: React.FC<CaseModelProps>;
export declare const CaseModelDemo: React.FC<Partial<CaseModelProps>>;

export default CaseModel;
