import * as React from "react";

export interface GuardrailFunnelProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Guardrail Funnel — The deterministic guardrails an agent's traffic passes through, as a funnel: requests, input check, PII redaction, tool-call allowlist, output check, delivered. Every stage a fixed row with how many it stopped or changed, how many got through and the share still in; in the middle a soft band per stage as wide as what reached it – the stopped part at its ends in the stage's color, what it redacted as a band – with a slow sheen running down. Click or focus a stage and cards show what it caught: the masked snippet, the rule that fired, and Allow once or Override
 */
export declare const GuardrailFunnel: React.FC<GuardrailFunnelProps | (Partial<GuardrailFunnelProps> & { demo: true })>;
export declare const GuardrailFunnelRaw: React.FC<GuardrailFunnelProps>;
export declare const GuardrailFunnelDemo: React.FC<Partial<GuardrailFunnelProps>>;

export default GuardrailFunnel;
