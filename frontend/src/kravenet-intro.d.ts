export interface PlayIntroOptions {
  onDone?: () => void;
  once?: boolean;
}

export function createIntro(canvas: HTMLCanvasElement): {
  render: (t: number) => void;
  resize: () => void;
};

export function playIntro(options?: PlayIntroOptions): () => void;
