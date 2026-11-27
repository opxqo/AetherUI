import * as React from "react";

export interface VoiceCaptureProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Voice Capture — A dictation panel while someone speaks – the voice in a quiet well as thin bars rising and falling with the loudness, the time ticking, a soft color glow beneath it
 */
export declare const VoiceCapture: React.FC<VoiceCaptureProps | (Partial<VoiceCaptureProps> & { demo: true })>;
export declare const VoiceCaptureRaw: React.FC<VoiceCaptureProps>;
export declare const VoiceCaptureDemo: React.FC<Partial<VoiceCaptureProps>>;

export default VoiceCapture;
