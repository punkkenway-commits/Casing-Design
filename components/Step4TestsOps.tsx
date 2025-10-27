
import React from 'react';
import type { FormData } from '../types';

interface Step4Props {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

const Step4TestsOps: React.FC<Step4Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-2">الخطوة 4: متطلبات السلامة والتشغيل</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="kickTolerance" className="block text-sm font-medium text-gray-300 mb-1">سعة تقبل الركلة (Kick Tolerance) (bbl)</label>
          <input
            type="number"
            id="kickTolerance"
            value={formData.kickTolerance}
            onChange={(e) => updateFormData({ kickTolerance: +e.target.value })}
            className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <div>
          <label htmlFor="bopTestPressure" className="block text-sm font-medium text-gray-300 mb-1">ضغط اختبار مانع الانفجار (BOP) (psi)</label>
          <input
            type="number"
            id="bopTestPressure"
            value={formData.bopTestPressure}
            onChange={(e) => updateFormData({ bopTestPressure: +e.target.value })}
            className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <div>
          <label htmlFor="casingTestPressure" className="block text-sm font-medium text-gray-300 mb-1">ضغط اختبار الغلاف بعد الإسمنت (psi)</label>
          <input
            type="number"
            id="casingTestPressure"
            value={formData.casingTestPressure}
            onChange={(e) => updateFormData({ casingTestPressure: +e.target.value })}
            className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
      </div>
      <div className="pt-4">
        <p className="text-gray-400">
          هذه البيانات ضرورية لحساب سيناريوهات الأحمال القصوى مثل (MAASP) وضمان سلامة البئر أثناء العمليات الحرجة.
        </p>
      </div>
    </div>
  );
};

export default Step4TestsOps;
