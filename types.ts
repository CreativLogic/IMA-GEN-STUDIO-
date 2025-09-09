
export interface EditingImageState {
  src: string;
  index: number;
}

export interface SessionData {
    prompt: string;
    numImages: 1 | 3;
    images: string[];
    historyImages: string[];
}
