import * as React from "react";

export interface ThreatModelProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Threat Model — Where an agent's data goes, as a data-flow diagram with trust boundaries – every flow says what it carries, and personal data leaving unredacted turns red with its fix
 */
export declare const ThreatModel: React.FC<ThreatModelProps | (Partial<ThreatModelProps> & { demo: true })>;
export declare const ThreatModelRaw: React.FC<ThreatModelProps>;
export declare const ThreatModelDemo: React.FC<Partial<ThreatModelProps>>;

export default ThreatModel;
