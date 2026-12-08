import * as React from "react";

export interface TokenForecastProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Token Forecast — What your agents used week by week and where it's heading – the line turning pink once a model joined, and a fan of the likely and possible forecast
 */
export declare const TokenForecast: React.FC<TokenForecastProps | (Partial<TokenForecastProps> & { demo: true })>;
export declare const TokenForecastRaw: React.FC<TokenForecastProps>;
export declare const TokenForecastDemo: React.FC<Partial<TokenForecastProps>>;

export default TokenForecast;
