import * as React from "react";

export interface RevenueChatProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Revenue Chat — A chat that answers with charts, on its own – KPI cards, a trend against last year, a split by region or a forecast under a few lines; drag across a line or click a bar to ask about just that part
 */
export declare const RevenueChat: React.FC<RevenueChatProps | (Partial<RevenueChatProps> & { demo: true })>;
export declare const RevenueChatRaw: React.FC<RevenueChatProps>;
export declare const RevenueChatDemo: React.FC<Partial<RevenueChatProps>>;

export default RevenueChat;
