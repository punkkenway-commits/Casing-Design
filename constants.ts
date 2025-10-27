
import { FormData } from './types';

export const initialFormData: FormData = {
  wellName: 'بئر افتراضي-1',
  wellType: 'directional',
  trajectory: [],
  h2s: 10,
  co2: 1,
  bhst: 250,
  porePressure: [],
  fracPressure: [],
  fitLotTests: [{ section: 'سطحي', depth: 3000, pressure: 2500 }],
  sections: [
    { sectionName: 'سطحي', mudWeight: 9.2 },
    { sectionName: 'متوسط', mudWeight: 11.5 },
    { sectionName: 'إنتاجي', mudWeight: 12.5 },
  ],
  cementDensity: 15.8,
  cementTop: 500,
  kickTolerance: 25,
  bopTestPressure: 5000,
  casingTestPressure: 3000,
  casingOptions: [
    { od: 13.375, availableGrades: ['K55', 'L80'], connectionTypes: ['BTC', 'STC'] },
    { od: 9.625, availableGrades: ['N80', 'L80', 'P110'], connectionTypes: ['BTC', 'Premium'] },
    { od: 7, availableGrades: ['P110', 'L80-13Cr'], connectionTypes: ['Premium'] },
  ],
  safetyFactors: {
    burst: 1.1,
    collapse: 1.0,
    tension: 1.3,
  },
};
