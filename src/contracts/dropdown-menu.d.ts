import * as React from "react";

export interface DropdownMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Dropdown Menu — Actions and choices behind any trigger – icons, shortcuts, checks, red items and submenus, a gliding highlight, type-ahead and the full menu keyboard
 */
export declare const DropdownMenu: React.FC<DropdownMenuProps | (Partial<DropdownMenuProps> & { demo: true })>;
export declare const DropdownMenuRaw: React.FC<DropdownMenuProps>;
export declare const DropdownMenuDemo: React.FC<Partial<DropdownMenuProps>>;

export default DropdownMenu;
