
import React from 'react';
import type { FormData, CasingOption } from '../types';

interface Step5Props {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

const Step5CasingOptions: React.FC<Step5Props> = ({ formData, updateFormData }) => {

  const handleCasingOptionChange = (index: number, field: keyof CasingOption, value: any) => {
    const updatedOptions = [...formData.casingOptions];
    if (field === 'availableGrades' || field === 'connectionTypes') {
       (updatedOptions[index] as any)[field] = value.split(',').map((s:string) => s.trim());
    } else {
        (updatedOptions[index] as any)[field] = value;
    }
    updateFormData({ casingOptions: updatedOptions });
  };
  
  const addCasingOption = () => {
    updateFormData({
      casingOptions: [...formData.casingOptions, { od: 0, availableGrades: [], connectionTypes: [] }]
    });
  };

  const handleSFChange = (field: keyof FormData['safetyFactors'], value: number) => {
    updateFormData({
        safetyFactors: {
            ...formData.safetyFactors,
            [field]: value
        }
    });
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-2">الخطوة 5: خيارات التغليف ومعايير التصميم</h2>
      
      <fieldset className="border border-gray-600 rounded-lg p-4">
        <legend className="px-2 text-lg font-semibold text-gray-300">أقطار ودرجات الفولاذ المتاحة</legend>
        <div className="space-y-4 mt-2">
            {formData.casingOptions.map((option, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-2 bg-gray-900/30 rounded-md">
                    <input
                        type="number"
                        placeholder="القطر الخارجي (OD)"
                        value={option.od || ''}
                        onChange={(e) => handleCasingOptionChange(index, 'od', +e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                    <input
                        type="text"
                        placeholder="الدرجات المتاحة (J55, N80..)"
                        value={option.availableGrades.join(', ')}
                        onChange={(e) => handleCasingOptionChange(index, 'availableGrades', e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                    <input
                        type="text"
                        placeholder="أنواع الوصلات (BTC, Premium..)"
                        value={option.connectionTypes.join(', ')}
                        onChange={(e) => handleCasingOptionChange(index, 'connectionTypes', e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                </div>
            ))}
        </div>
        <button onClick={addCasingOption} className="mt-4 px-4 py-2 bg-cyan-800 text-white rounded-md hover:bg-cyan-700 transition-colors text-sm">إضافة خيار غلاف</button>
      </fieldset>

      <fieldset className="border border-gray-600 rounded-lg p-4">
        <legend className="px-2 text-lg font-semibold text-gray-300">عوامل الأمان المطلوبة (Safety Factors)</legend>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
            <div>
              <label htmlFor="burst" className="block text-sm font-medium text-gray-300 mb-1">انفجار (Burst)</label>
              <input
                type="number"
                id="burst"
                step="0.05"
                value={formData.safetyFactors.burst}
                onChange={(e) => handleSFChange('burst', +e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
            <div>
              <label htmlFor="collapse" className="block text-sm font-medium text-gray-300 mb-1">انهيار (Collapse)</label>
              <input
                type="number"
                id="collapse"
                step="0.05"
                value={formData.safetyFactors.collapse}
                onChange={(e) => handleSFChange('collapse', +e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
            <div>
              <label htmlFor="tension" className="block text-sm font-medium text-gray-300 mb-1">شد (Tension)</label>
              <input
                type="number"
                id="tension"
                step="0.05"
                value={formData.safetyFactors.tension}
                onChange={(e) => handleSFChange('tension', +e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
        </div>
      </fieldset>
    </div>
  );
};

export default Step5CasingOptions;
