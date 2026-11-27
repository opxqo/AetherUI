import * as React from "react";

export interface RepoMapProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Repo Map — A codebase as a treemap with coding agents working on it – every folder a group, every file a tile as large as its lines, in Context Map's tiles. Each agent is its pixel mark hopping from file to file; a file it edits fills with its color from the bottom up with a sheen running over it and keeps the color once it moves on, so the map fills as the work goes on. A file it only reads gets a dashed edge, two agents in one file blink orange. Point at a file for its path, lines and who changed what; click an agent to keep its files clear
 */
export declare const RepoMap: React.FC<RepoMapProps | (Partial<RepoMapProps> & { demo: true })>;
export declare const RepoMapRaw: React.FC<RepoMapProps>;
export declare const RepoMapDemo: React.FC<Partial<RepoMapProps>>;

export default RepoMap;
