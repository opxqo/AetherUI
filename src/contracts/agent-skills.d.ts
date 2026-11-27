import * as React from "react";

export interface AgentSkillsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent / Skills — What your agent knows how to do – your skills as calm cards with a switch, filtered by what they're for; skills to discover below whose Install fills a ring and lands among yours; and each skill with two weeks of runs, when it steps in, its steps and what it needs
 */
export declare const AgentSkills: React.FC<AgentSkillsProps | (Partial<AgentSkillsProps> & { demo: true })>;
export declare const AgentSkillsRaw: React.FC<AgentSkillsProps>;
export declare const AgentSkillsDemo: React.FC<Partial<AgentSkillsProps>>;

export default AgentSkills;
