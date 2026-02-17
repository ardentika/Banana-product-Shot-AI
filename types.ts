
export type AspectRatio = "1:1" | "3:4" | "4:3" | "9:16" | "16:9";

export enum LightingStyle {
  NATURAL = "Natural",
  STUDIO = "Studio Softbox",
  CINEMATIC = "Cinematic Drama",
  NEON = "Cyberpunk Neon",
  GOLDEN_HOUR = "Golden Hour",
  MOODY = "Dark & Moody",
  BRIGHT = "High-Key / Airy"
}

export enum CameraPerspective {
  EYE_LEVEL = "Eye Level",
  TOP_DOWN = "Top-down (Flat lay)",
  LOW_ANGLE = "Low Angle (Heroic)",
  MACRO = "Close-up (Macro)",
  WIDE_SHOT = "Wide Environment"
}

export interface AppState {
  productImages: string[]; // Changed from productImage: string | null
  styleReference: string | null;
  aspectRatio: AspectRatio;
  lighting: LightingStyle;
  perspective: CameraPerspective;
  generatedPrompt: string;
  isGeneratingPrompt: boolean;
  isGeneratingImage: boolean;
  resultImage: string | null;
  error: string | null;
}
