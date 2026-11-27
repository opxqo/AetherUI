import * as React from "react";

export interface DeepResearchProgressProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Deep Research Progress — An agent researching a question – its name, model, clock and Stop on top, the sources it finds on the left, each with its site's logo, the report taking shape section by section on the right. A line with rounded corners runs from the source it reads to the section it writes, a light running along it; when the source is read, its logo drops into the section's citations, and sources, citations and words count up in the footer. Point at a source for the passage it took and where it is cited; Dig deeper sends the agent back into a section
 */
export declare const DeepResearchProgress: React.FC<DeepResearchProgressProps | (Partial<DeepResearchProgressProps> & { demo: true })>;
export declare const DeepResearchProgressRaw: React.FC<DeepResearchProgressProps>;
export declare const DeepResearchProgressDemo: React.FC<Partial<DeepResearchProgressProps>>;

export default DeepResearchProgress;
