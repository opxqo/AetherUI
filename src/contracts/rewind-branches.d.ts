import * as React from "react";

export interface RewindBranchesProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Rewind Branches — An agent run with checkpoints, drawn like a git graph – rewind to one and the run forks into a new attempt while the old future stays as a gray dashed line
 */
export declare const RewindBranches: React.FC<RewindBranchesProps | (Partial<RewindBranchesProps> & { demo: true })>;
export declare const RewindBranchesRaw: React.FC<RewindBranchesProps>;
export declare const RewindBranchesDemo: React.FC<Partial<RewindBranchesProps>>;

export default RewindBranches;
