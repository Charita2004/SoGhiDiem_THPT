export enum EvaluationLevel {
  GOOD = 'Tốt',
  FAIR = 'Khá',
  PASS = 'Đạt',
  FAIL = 'Chưa đạt'
}

export interface CriteriaItem {
  id: string;
  label: string;
  value: string;
  highlight?: boolean;
}
