import * as React from "react";

export interface AgentStateMachineProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent State Machine — One agent as a state diagram – every state it can be in is a card, every transition a line with a count of how often the run took it: forward to the right, back to an earlier state around underneath, a retry as a loop on top. The current state glows in the agent's blue with its pixel mark twinkling, a waiting state is amber, the final one carries a bullseye; when the agent moves on, a light runs along that transition and its count rolls up. Point at a state and its transitions come forward; click a state or a count and its card says how long the agent spent there and what made it leave
 */
export declare const AgentStateMachine: React.FC<AgentStateMachineProps | (Partial<AgentStateMachineProps> & { demo: true })>;
export declare const AgentStateMachineRaw: React.FC<AgentStateMachineProps>;
export declare const AgentStateMachineDemo: React.FC<Partial<AgentStateMachineProps>>;

export default AgentStateMachine;
