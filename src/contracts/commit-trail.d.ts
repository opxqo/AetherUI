import * as React from "react";

export interface CommitTrailProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Commit Trail — One line per commit with a tinted check on a blue trail, the message, a colored tag for the kind of change and how long ago; open a commit for who wrote it (agents with their pixel mark), the hash and what changed. A merge folds the commits it brought in, which bend off the trail as small dots. While an agent commits its marker turns and "Committing" shimmers, and when it lands the check draws itself
 */
export declare const CommitTrail: React.FC<CommitTrailProps | (Partial<CommitTrailProps> & { demo: true })>;
export declare const CommitTrailRaw: React.FC<CommitTrailProps>;
export declare const CommitTrailDemo: React.FC<Partial<CommitTrailProps>>;

export default CommitTrail;
