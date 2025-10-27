
import React from 'react';
import type { CasingDesignResponse } from '../types';
import SpinnerIcon from './icons/SpinnerIcon';
import WellSketch from './WellSketch';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Step6Props {
  results: CasingDesignResponse | null;
  isLoading: boolean;
  error: string | null;
}

const Step6Results: React.FC<Step6Props> = ({ results, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <SpinnerIcon />
        <h2 className="text-2xl font-semibold text-cyan-400 mt-4">جاري تحليل البيانات وتوليد التصميم...</h2>
        <p className="text-gray-400 mt-2">قد تستغرق هذه العملية بضع لحظات. يقوم الذكاء الاصطناعي بحساب آلاف الاحتمالات.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center text-red-400">
        <h2 className="text-2xl font-semibold">حدث خطأ</h2>
        <p className="mt-2 bg-red-900/50 p-4 rounded-md">{error}</p>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="text-center min-h-[400px] flex items-center justify-center">
        <p className="text-gray-500 text-lg">لم يتم توليد النتائج بعد.</p>
      </div>
    );
  }

  const pressureData = results.pressureWindow.map(p => ({
    ...p,
    tvd: -p.tvd // For vertical plot
  }));

  return (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-cyan-400 border-b-2 border-cyan-500/30 pb-3">تقرير تصميم الغلاف النهائي</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-200 mb-4">نافذة الضغط الآمنة</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={pressureData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
              <XAxis 
                dataKey="porePressure" 
                type="number" 
                label={{ value: 'Pressure (psi)', position: 'insideBottom', offset: -5 }} 
                stroke="#A0AEC0"
                domain={['dataMin', 'dataMax']}
                />
              <YAxis 
                dataKey="tvd" 
                label={{ value: 'TVD (ft)', angle: -90, position: 'insideLeft' }} 
                stroke="#A0AEC0"
                tickFormatter={(tick) => `${-tick}`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }}
                labelFormatter={(label) => `TVD: ${-label} ft`}
              />
              <Legend />
              <Line type="monotone" dataKey="porePressure" name="Pore Pressure" stroke="#38B2AC" dot={false} />
              <Line type="monotone" dataKey="fracPressure" name="Fracture Pressure" stroke="#E53E3E" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div>
            <h3 className="text-xl font-semibold text-gray-200 mb-4">مخطط البئر</h3>
            <WellSketch casingProgram={results.casingProgram} />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-200 mb-4">برنامج التغليف الموصى به</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-900/50 rounded-lg">
            <thead className="bg-gray-700">
              <tr>
                <th className="p-3 text-sm font-semibold tracking-wide text-right">نوع الغلاف</th>
                <th className="p-3 text-sm font-semibold tracking-wide text-right">عمق الإعداد (MD)</th>
                <th className="p-3 text-sm font-semibold tracking-wide text-right">القطر (OD)</th>
                <th className="p-3 text-sm font-semibold tracking-wide text-right">الوزن (lb/ft)</th>
                <th className="p-3 text-sm font-semibold tracking-wide text-right">الدرجة</th>
                <th className="p-3 text-sm font-semibold tracking-wide text-right">الوصلة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {results.casingProgram.map((item, i) => (
                <React.Fragment key={i}>
                  {item.casingDetails.map((detail, j) => (
                     <tr key={`${i}-${j}`} className="hover:bg-gray-800/50">
                        { j === 0 && <td rowSpan={item.casingDetails.length} className="p-3 text-sm text-gray-300 font-medium align-top">{item.casingType}</td>}
                        { j === 0 && <td rowSpan={item.casingDetails.length} className="p-3 text-sm text-gray-300 align-top">{item.settingDepthMd} ft</td>}
                        <td className="p-3 text-sm text-gray-300">{detail.od}"</td>
                        <td className="p-3 text-sm text-gray-300">{detail.weight}</td>
                        <td className="p-3 text-sm text-gray-300">{detail.grade}</td>
                        <td className="p-3 text-sm text-gray-300">{detail.connection}</td>
                      </tr>
                  ))}
                  <tr className="bg-gray-800"><td colSpan={6} className="p-2 text-xs text-cyan-300"><em>مبرر عمق الإعداد: {item.justification}</em></td></tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
       <div>
        <h3 className="text-xl font-semibold text-gray-200 mb-4">الفرضيات والتوصيات</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900/50 p-4 rounded-lg">
                <h4 className="font-semibold text-lg text-cyan-400 mb-2">الفرضيات الأساسية</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-300">
                    {results.assumptions.map((a, i) => <li key={i}>{a}</li>)}
                </ul>
            </div>
             <div className="bg-gray-900/50 p-4 rounded-lg">
                <h4 className="font-semibold text-lg text-green-400 mb-2">توصيات إضافية</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-300">
                    {results.recommendations.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Step6Results;
