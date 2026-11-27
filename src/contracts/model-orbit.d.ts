import * as React from "react";

export interface ModelOrbitProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Model Orbit — AI model makers evenly around a slanted track – app tiles leaning back with it, blue beams arcing to a hub with the agent's pixel mark and sparks running along them; point at a logo for its name, drag to turn it
 */
export declare const ModelOrbit: React.FC<ModelOrbitProps | (Partial<ModelOrbitProps> & { demo: true })>;
export declare const ModelOrbitRaw: React.FC<ModelOrbitProps>;
export declare const ModelOrbitDemo: React.FC<Partial<ModelOrbitProps>>;

export default ModelOrbit;
