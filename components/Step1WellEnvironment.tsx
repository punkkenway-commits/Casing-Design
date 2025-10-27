
import React, { useCallback, useRef } from 'react';
import type { FormData, TrajectoryPoint } from '../types';
import UploadIcon from './icons/UploadIcon';

interface Step1Props {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

const Step1WellEnvironment: React.FC<Step1Props> = ({ formData, updateFormData }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const lines = text.split('\n').slice(1); // Skip header
        const trajectory: TrajectoryPoint[] = lines.map(line => {
          const [md, tvd] = line.split(',').map(Number);
          return { md, tvd };
        }).filter(p => !isNaN(p.md) && !isNaN(p.tvd));
        updateFormData({ trajectory });
      };
      reader.readAsText(file);
    }
  }, [updateFormData]);

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-2">الخطوة 1: بيانات البئر والبيئة</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="wellName" className="block text-sm font-medium text-gray-300 mb-1">اسم الحقل/البئر</label>
          <input
            type="text"
            id="wellName"
            value={formData.wellName}
            onChange={(e) => updateFormData({ wellName: e.target.value })}
            className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <div>
          <label htmlFor="wellType" className="block text-sm font-medium text-gray-300 mb-1">نوع البئر</label>
          <select
            id="wellType"
            value={formData.wellType}
            onChange={(e) => updateFormData({ wellType: e.target.value as FormData['wellType'] })}
            className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
          >
            <option value="vertical">عمودي</option>
            <option value="directional">انحرافي</option>
            <option value="horizontal">أفقي</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">مسار البئر (Survey)</label>
        <div 
            className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-cyan-500 transition-colors"
            onClick={() => fileInputRef.current?.click()}
        >
          <div className="space-y-1 text-center">
            <UploadIcon />
            <div className="flex text-sm text-gray-400">
              <p className="pl-1">ارفع ملف CSV (MD, TVD)</p>
            </div>
             <p className="text-xs text-gray-500">{formData.trajectory.length > 0 ? `${formData.trajectory.length} نقطة تم تحميلها` : "لم يتم اختيار ملف"}</p>
          </div>
        </div>
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".csv"
        />
      </div>

      <fieldset className="border border-gray-600 rounded-lg p-4">
        <legend className="px-2 text-lg font-semibold text-gray-300">بيئة التآكل وحرارة القاع</legend>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
            <div>
              <label htmlFor="h2s" className="block text-sm font-medium text-gray-300 mb-1">H₂S (ppm)</label>
              <input
                type="number"
                id="h2s"
                value={formData.h2s}
                onChange={(e) => updateFormData({ h2s: +e.target.value })}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
            <div>
              <label htmlFor="co2" className="block text-sm font-medium text-gray-300 mb-1">CO₂ (%)</label>
              <input
                type="number"
                id="co2"
                value={formData.co2}
                onChange={(e) => updateFormData({ co2: +e.target.value })}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
            <div>
              <label htmlFor="bhst" className="block text-sm font-medium text-gray-300 mb-1">حرارة قاع البئر BHST (°F)</label>
              <input
                type="number"
                id="bhst"
                value={formData.bhst}
                onChange={(e) => updateFormData({ bhst: +e.target.value })}
                className="w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              />
            </div>
        </div>
      </fieldset>
    </div>
  );
};

export default Step1WellEnvironment;
