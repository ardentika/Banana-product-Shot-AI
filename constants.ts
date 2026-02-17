
import { AspectRatio, LightingStyle, CameraPerspective } from './types';

export const ASPECT_RATIOS: { label: string; value: AspectRatio }[] = [
  { label: "Square (1:1)", value: "1:1" },
  { label: "Portrait (3:4)", value: "3:4" },
  { label: "Landscape (4:3)", value: "4:3" },
  { label: "Social Story (9:16)", value: "9:16" },
  { label: "Widescreen (16:9)", value: "16:9" },
];

export const LIGHTING_STYLES = Object.values(LightingStyle);
export const CAMERA_PERSPECTIVES = Object.values(CameraPerspective);

export const GEMINI_IMAGE_MODEL = 'gemini-2.5-flash-image';
export const GEMINI_TEXT_MODEL = 'gemini-3-flash-preview';
