
import React, { useCallback, useRef } from 'react';
import type { FormData, PressurePoint, FitLotTest } from '../types';
import UploadIcon from './icons/UploadIcon';

interface Step2Props {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
}

const Step2Pressures: React.FC<Step2Props> = ({ formData, updateFormData }) => {
  const porePressureFileRef = useRef<HTMLInputElement>(null);
  const fracPressureFileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((file: File, type: 'pore' | 'frac') => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n').slice(1);
      const pressureData: PressurePoint[] = lines.map(line => {
        const [depth, pressure] = line.split(',').map(Number);
        return { depth, pressure };
      }).filter(p => !isNaN(p.depth) && !isNaN(p.pressure));

      if (type === 'pore') {
        updateFormData({ porePressure: pressureData });
      } else {
        updateFormData({ fracPressure: pressureData });
      }
    };
    reader.readAsText(file);
  }, [updateFormData]);
  
  const handleFitLotChange = (index: number, field: keyof FitLotTest, value: string | number) => {
    const updatedTests = [...formData.fitLotTests];
    (updatedTests[index] as any)[field] = value;
    updateFormData({ fitLotTests: updatedTests });
  };

  const addFitLotTest = () => {
    updateFormData({
      fitLotTests: [...formData.fitLotTests, { section: '', depth: 0, pressure: 0 }]
    });
  };


  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-2">الخطوة 2: الجيولوجيا والضغوط</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">بروفايل ضغط المسام (Pore Pressure)</label>
          <div 
              className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-cyan-500 transition-colors"
              onClick={() => porePressureFileRef.current?.click()}
          >
            <div className="space-y-1 text-center">
              <UploadIcon />
              <div className="flex text-sm text-gray-400">
                <p className="pl-1">ارفع ملف CSV (Depth, Pressure)</p>
              </div>
              <p className="text-xs text-gray-500">{formData.porePressure.length > 0 ? `${formData.porePressure.length} نقطة تم تحميلها` : "لم يتم اختيار ملف"}</p>
            </div>
          </div>
          <input type="file" ref={porePressureFileRef} onChange={(e) => e.target.files && handleFileChange(e.target.files[0], 'pore')} className="hidden" accept=".csv" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">بروفايل ضغط الكسر (Fracture Pressure)</label>
          <div 
              className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-cyan-500 transition-colors"
              onClick={() => fracPressureFileRef.current?.click()}
          >
            <div className="space-y-1 text-center">
              <UploadIcon />
              <div className="flex text-sm text-gray-400">
                <p className="pl-1">ارفع ملف CSV (Depth, Pressure)</p>
              </div>
              <p className="text-xs text-gray-500">{formData.fracPressure.length > 0 ? `${formData.fracPressure.length} نقطة تم تحميلها` : "لم يتم اختيار ملف"}</p>
            </div>
          </div>
          <input type="file" ref={fracPressureFileRef} onChange={(e) => e.target.files && handleFileChange(e.target.files[0], 'frac')} className="hidden" accept=".csv" />
        </div>
      </div>
      
      <fieldset className="border border-gray-600 rounded-lg p-4">
        <legend className="px-2 text-lg font-semibold text-gray-300">اختبارات FIT/LOT</legend>
        <div className="space-y-4 mt-2">
            {formData.fitLotTests.map((test, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-2 bg-gray-900/30 rounded-md">
                    <input
                        type="text"
                        placeholder="اسم المقطع"
                        value={test.section}
                        onChange={(e) => handleFitLotChange(index, 'section', e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                     <input
                        type="number"
                        placeholder="العمق (ft)"
                        value={test.depth || ''}
                        onChange={(e) => handleFitLotChange(index, 'depth', +e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                     <input
                        type="number"
                        placeholder="الضغط (psi)"
                        value={test.pressure || ''}
                        onChange={(e) => handleFitLotChange(index, 'pressure', +e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    />
                </div>
            ))}
        </div>
        <button onClick={addFitLotTest} className="mt-4 px-4 py-2 bg-cyan-800 text-white rounded-md hover:bg-cyan-700 transition-colors text-sm">إضافة اختبار</button>
      </fieldset>
    </div>
  );
};

export default Step2Pressures;
