import * as React from "react";

export interface ContextMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Context Menu — The menu a right-click opens, right at the pointer – a long press on touch, Shift F10 from the keyboard, items built for what was clicked, with icons, shortcuts, checks, red items and submenus
 */
export declare const ContextMenu: React.FC<ContextMenuProps | (Partial<ContextMenuProps> & { demo: true })>;
export declare const ContextMenuRaw: React.FC<ContextMenuProps>;
export declare const ContextMenuDemo: React.FC<Partial<ContextMenuProps>>;

export default ContextMenu;
