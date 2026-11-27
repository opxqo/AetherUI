import * as React from "react";

export interface BrandRegionsProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * AI Search / Regions — Where a brand shows up in AI answers, country by country – a world map shaded by visibility, share of voice or sentiment, with the regions ranked beside it
 */
export declare const BrandRegions: React.FC<BrandRegionsProps | (Partial<BrandRegionsProps> & { demo: true })>;
export declare const BrandRegionsRaw: React.FC<BrandRegionsProps>;
export declare const BrandRegionsDemo: React.FC<Partial<BrandRegionsProps>>;

export default BrandRegions;
