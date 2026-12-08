import * as React from "react";

export interface ExtractionReviewProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Extraction Review — Checking what an agent pulled out of documents – every field shows where it came from, and a wrong lookup becomes a failure case the agent learns from
 */
export declare const ExtractionReview: React.FC<ExtractionReviewProps | (Partial<ExtractionReviewProps> & { demo: true })>;
export declare const ExtractionReviewRaw: React.FC<ExtractionReviewProps>;
export declare const ExtractionReviewDemo: React.FC<Partial<ExtractionReviewProps>>;

export default ExtractionReview;
