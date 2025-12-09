
export type AbacaGrade = 'S2' | 'S3' | 'H' | 'G' | 'JK' | 'M1' | 'Y1' | 'Y2' | 'I' | 'EF' | 'Unknown';

export type View = 'home' | 'camera' | 'results' | 'allGrades' | 'searchResults' | 'history' | 'settings';

export interface Prediction {
  className: string;
  probability: number;
}

export interface AbacaDetails {
  description: string;
  price: string;
  uses: string[];
}

export interface AnalysisResult extends AbacaDetails {
  grade: AbacaGrade;
  confidence: number;
}

export interface HistoryRecord {
  id: string;
  timestamp: number;
  grade: string;
  confidence: number;
  fiberType: 'abaca' | 'pina';
}

// Declare the Teachable Machine global object for TypeScript
declare global {
  // eslint-disable-next-line no-var
  var tmImage: any;
}
