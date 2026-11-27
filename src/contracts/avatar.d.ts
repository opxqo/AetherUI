import * as React from "react";

export interface AvatarProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Avatar — A person's picture or initials on a soft color of their own – rounded squares for workspaces, an agent's pixel mark that twinkles while it works, a status dot and a group that overlaps and ends in +N
 */
export declare const Avatar: React.FC<AvatarProps | (Partial<AvatarProps> & { demo: true })>;
export declare const AvatarRaw: React.FC<AvatarProps>;
export declare const AvatarDemo: React.FC<Partial<AvatarProps>>;

export default Avatar;
