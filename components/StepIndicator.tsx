
import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  'البيئة والبئر',
  'الضغوط',
  'السوائل والإسمنت',
  'الاختبارات والعمليات',
  'خيارات التغليف',
  'النتائج'
];

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <React.Fragment key={stepNumber}>
              <div className="flex flex-col items-center text-center">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-lg sm:text-xl font-bold transition-all duration-300 ${
                    isActive ? 'bg-cyan-500 text-white ring-4 ring-cyan-500/50' : 
                    isCompleted ? 'bg-green-500 text-white' : 
                    'bg-gray-700 text-gray-400'
                  }`}
                >
                  {isCompleted ? '✓' : stepNumber}
                </div>
                <p className={`mt-2 text-xs sm:text-sm transition-all duration-300 ${isActive ? 'text-cyan-400 font-semibold' : 'text-gray-400'}`}>
                  {label}
                </p>
              </div>
              {stepNumber < totalSteps && (
                <div className={`flex-1 h-1 mx-2 sm:mx-4 transition-all duration-500 ${isCompleted ? 'bg-green-500' : 'bg-gray-700'}`}></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;
