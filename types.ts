// FIX: Implemented the necessary type definitions for the application.
export interface EditingImageState {
  src: string; // data URL for display
  base64Data: string;
  mimeType: string;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

export type OutputType = 'image' | 'video';

export interface ReferenceImage {
    src: string;
    base64Data: string;
    mimeType: string;
}
