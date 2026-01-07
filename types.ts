
export interface Quote {
  text: string;
  author: string;
  category: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  TRANSITIONING = 'TRANSITIONING'
}
