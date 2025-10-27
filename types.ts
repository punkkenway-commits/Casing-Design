
export interface TrajectoryPoint {
  md: number;
  tvd: number;
}

export interface PressurePoint {
  depth: number;
  pressure: number;
}

export interface SectionData {
  sectionName: string;
  mudWeight: number;
}

export interface FitLotTest {
  section: string;
  depth: number;
  pressure: number;
}

export interface CasingOption {
  od: number;
  availableGrades: string[];
  connectionTypes: string[];
}

export interface FormData {
  wellName: string;
  wellType: 'vertical' | 'directional' | 'horizontal';
  trajectory: TrajectoryPoint[];
  h2s: number;
  co2: number;
  bhst: number;
  porePressure: PressurePoint[];
  fracPressure: PressurePoint[];
  fitLotTests: FitLotTest[];
  sections: SectionData[];
  cementDensity: number;
  cementTop: number;
  kickTolerance: number;
  bopTestPressure: number;
  casingTestPressure: number;
  casingOptions: CasingOption[];
  safetyFactors: {
    burst: number;
    collapse: number;
    tension: number;
  };
}

// Gemini Response Types
export interface PressureWindowPoint {
  tvd: number;
  porePressure: number;
  fracPressure: number;
  mudWeight: number;
}

export interface CasingDetail {
  od: number;
  weight: number;
  grade: string;
  connection: string;
  topMd: number;
  bottomMd: number;
}

export interface CasingProgramItem {
  casingType: string;
  settingDepthMd: number;
  settingDepthTvd: number;
  justification: string;
  casingDetails: CasingDetail[];
}

export interface LoadCase {
  casingType: string;
  loadCase: string;
  burstLoad: number;
  burstCapacity: number;
  burstSf: number;
  collapseLoad: number;
  collapseCapacity: number;
  collapseSf: number;
  tensionLoad: number;
  tensionCapacity: number;
  tensionSf: number;
}

export interface MaaspValue {
    annulus: string;
    maasp: number;
}

export interface CasingDesignResponse {
  pressureWindow: PressureWindowPoint[];
  casingProgram: CasingProgramItem[];
  loadCaseAnalysis: LoadCase[];
  maaspValues: MaaspValue[];
  assumptions: string[];
  recommendations: string[];
}
