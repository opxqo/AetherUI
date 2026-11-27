import * as React from "react";

export interface SkeletonComponentProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Skeleton — Gray shapes in the exact size of the content they stand in for – a soft sheen sweeping across all of them in step, a Loading wrapper that tells screen readers and fades in late, so fast loads never flash
 */
export declare const SkeletonComponent: React.FC<SkeletonComponentProps | (Partial<SkeletonComponentProps> & { demo: true })>;
export declare const SkeletonComponentRaw: React.FC<SkeletonComponentProps>;
export declare const SkeletonComponentDemo: React.FC<Partial<SkeletonComponentProps>>;

export default SkeletonComponent;
