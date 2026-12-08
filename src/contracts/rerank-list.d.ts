import * as React from "react";

export interface RerankListProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Rerank List — What a search found for a question and what a reranker kept – each chunk with its similarity and relevance, and a line that cuts off what goes into the prompt
 */
export declare const RerankList: React.FC<RerankListProps | (Partial<RerankListProps> & { demo: true })>;
export declare const RerankListRaw: React.FC<RerankListProps>;
export declare const RerankListDemo: React.FC<Partial<RerankListProps>>;

export default RerankList;
