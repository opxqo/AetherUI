import * as React from "react";

export interface VoiceSessionProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Voice Session — A live voice call with an agent – both voices as audio waves with the pause between them measured, the words as they are spoken, voice-to-voice latency split up against a budget
 */
export declare const VoiceSession: React.FC<VoiceSessionProps | (Partial<VoiceSessionProps> & { demo: true })>;
export declare const VoiceSessionRaw: React.FC<VoiceSessionProps>;
export declare const VoiceSessionDemo: React.FC<Partial<VoiceSessionProps>>;

export default VoiceSession;
