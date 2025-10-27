
import React from 'react';
import { CasingProgramItem } from '../types';

interface WellSketchProps {
  casingProgram: CasingProgramItem[];
}

const WellSketch: React.FC<WellSketchProps> = ({ casingProgram }) => {
  if (!casingProgram || casingProgram.length === 0) {
    return <div className="h-full w-full bg-gray-900 rounded-md flex items-center justify-center"><p className="text-gray-500">لا توجد بيانات لرسم المخطط</p></div>;
  }

  const maxDepth = Math.max(...casingProgram.map(c => c.settingDepthMd));
  const casingWidths = [100, 80, 60, 40, 20]; // Percentage widths
  const colors = ['#6366F1', '#A855F7', '#EC4899', '#F59E0B', '#10B981'];

  return (
    <div className="h-[400px] w-full bg-gray-900 p-4 rounded-md relative overflow-hidden">
      <svg width="100%" height="100%" viewBox={`0 0 200 ${maxDepth}`} preserveAspectRatio="none">
        {/* Wellbore */}
        <path d={`M 50,0 V ${maxDepth} H 150 V 0 Z`} fill="#4A3728" />
        
        {casingProgram.map((casing, index) => {
          const width = 200 * (casingWidths[index % casingWidths.length] / 2 / 100);
          const depth = casing.settingDepthMd;
          const color = colors[index % colors.length];
          
          return (
            <g key={casing.casingType}>
              <path 
                d={`M ${100-width},0 V ${depth} H ${100+width} V 0 Z`} 
                fill={color} 
                fillOpacity="0.4"
                stroke={color}
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
      </svg>
      <div className="absolute top-0 right-0 h-full w-full p-4 pointer-events-none">
        {casingProgram.map((casing, index) => {
          const depthPercent = (casing.settingDepthMd / maxDepth) * 100;
          return (
             <div key={casing.casingType} className="absolute text-xs" style={{ top: `${depthPercent}%`, right: '10px', transform: 'translateY(-100%)' }}>
                <span className="text-white bg-black/50 px-1 rounded">{casing.casingType} @ {casing.settingDepthMd} ft</span>
             </div>
          )
        })}
         <div className="absolute top-0 left-4 text-xs text-gray-400">0 ft</div>
         <div className="absolute bottom-0 left-4 text-xs text-gray-400">{maxDepth} ft</div>
      </div>
    </div>
  );
};

export default WellSketch;
