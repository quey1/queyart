export interface EditResult {
  imageData: string | null;
  text: string | null;
}

export interface HistoryItem {
  id: string;
  originalImage: string;
  prompt: string;
  resultImage: string;
  timestamp: number;
}
