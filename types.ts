
export interface Milestone {
  year: number;
  age: number;
  peak: number | string | null;
  challenge: number | string | null;
}

export interface NumerologyResult {
  lifePath: string;
  mission: string;
  soulUrge: string;
  personality: string;
  birthDay: string;
  attitude: string;
  missingNumbers: number[];
  passionNumbers: number[];
  maturity: string;
  balance: string;
  karmicDebtCode: string;
  karmicDebtStatus: { code: string; has: boolean }[];
  subconscious: string;
  destinyCycles: string;
  peaks: string;
  challenges: string;
  personalYear: string;
  personalYearNext: string;
  personalMonth: string;
  personalDay: string;
  birthChart: number[][];
  nameChart: number[][];
  combinedChart: number[][];
  milestones: Milestone[];
}

export interface UserInfo {
  fullName: string;
  dob: string;
}
