import * as React from "react";

export interface ToolCallsNetworkProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Tool Calls Network — Every LLM and tool call of an agent run as rows, like the Network tab of the browser's developer tools – status, name with the tool's logo, the agent that made it, size and time, and a small waterfall where each call is a bar on the run's timeline, split into queued, waiting for the first token, streaming and tool execution. New calls stream in at the bottom while running bars grow at the "now" edge; drag across the overview strip for a stretch of time, filter by LLM, tools, errors or retries, sort like DevTools, and open a call for its request and response as pretty JSON, its timing phase by phase and every retry
 */
export declare const ToolCallsNetwork: React.FC<ToolCallsNetworkProps | (Partial<ToolCallsNetworkProps> & { demo: true })>;
export declare const ToolCallsNetworkRaw: React.FC<ToolCallsNetworkProps>;
export declare const ToolCallsNetworkDemo: React.FC<Partial<ToolCallsNetworkProps>>;

export default ToolCallsNetwork;
