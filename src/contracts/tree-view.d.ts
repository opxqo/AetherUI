import * as React from "react";

export interface TreeViewProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Tree View — A nested list of folders and files or any hierarchy – branches that open with a chevron and grow in height, indent guides, one selected row, icons and quiet meta, arrow keys and type-ahead as in the WAI-ARIA tree
 */
export declare const TreeView: React.FC<TreeViewProps | (Partial<TreeViewProps> & { demo: true })>;
export declare const TreeViewRaw: React.FC<TreeViewProps>;
export declare const TreeViewDemo: React.FC<Partial<TreeViewProps>>;

export default TreeView;
