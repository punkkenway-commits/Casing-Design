
import React from 'react';
import type { FormData, SectionData } from '../types';

interface Step3Props {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

const Step3FluidsCement: React.FC<Step3Props> = ({ formData, updateFormData }) => {

  const handleSectionChange = (index: number, field: keyof SectionData, value: string | number) => {
    const updatedSections = [...formData.sections];
    (updatedSections[index] as any)[field] = value;
    updateFormData({ sections: updatedSections });
  };
  
  const addSection = () => {
    updateFormData({
      sections: [...formData.sections, { sectionName: '', mudWeight: 0 }]
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-2">الخطوة 3: سوائل الحفر والإسمنت</h2>
      
      <fieldset className="border border-gray-600 rounded-lg p-4">
        <legend className="px-2 text-lg font-semibold text-gray-300">كثافة طين الحفر لكل مقطع</legend>
        <div className="space-y-4 mt-2">
            {formData.sections.map((section, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-2 bg-gray-900/30 rounded-md">
                    <input
                        type="text"
                        placeholder="اسم المقطع (مثال: سطحي 20 بوصة)"
                        value={section.sectionName}
                        onChange={(e) => handleSectionChange(index, 'sectionName', e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                    <input
                        type="number"
                        placeholder="كثافة الطين (ppg)"
                        value={section.mudWeight || ''}
                        onChange={(e) => handleSectionChange(index, 'mudWeight', +e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                </div>
            ))}
        </div>
        <button onClick={addSection} className="mt-4 px-4 py-2 bg-cyan-800 text-white rounded-md hover:bg-cyan-700 transition-colors text-sm">إضافة مقطع</button>
      </fieldset>

      <fieldset className="border border-gray-600 rounded-lg p-4">
        <legend className="px-2 text-lg font-semibold text-gray-300">خصائص الإسمنت</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
            <div>
              <label htmlFor="cementDensity" className="block text-sm font-medium text-gray-300 mb-1">كثافة السَّلَري (ppg)</label>
              <input
                type="number"
                id="cementDensity"
                value={formData.cementDensity}
                onChange={(e) => updateFormData({ cementDensity: +e.target.value })}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
            <div>
              <label htmlFor="cementTop" className="block text-sm font-medium text-gray-300 mb-1">أعلى ارتفاع إسمنت متوقع (TOC) (ft)</label>
              <input
                type="number"
                id="cementTop"
                value={formData.cementTop}
                onChange={(e) => updateFormData({ cementTop: +e.target.value })}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
        </div>
      </fieldset>
    </div>
  );
};

export default Step3FluidsCement;
