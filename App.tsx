
import React, { useState } from 'react';
import { initialFormData } from './constants';
import { FormData, CasingDesignResponse } from './types';

import Step1WellEnvironment from './components/Step1WellEnvironment';
import Step2Pressures from './components/Step2Pressures';
import Step3FluidsCement from './components/Step3FluidsCement';
import Step4TestsOps from './components/Step4TestsOps';
import Step5CasingOptions from './components/Step5CasingOptions';
import Step6Results from './components/Step6Results';
import StepIndicator from './components/StepIndicator';
import ChevronLeftIcon from './components/icons/ChevronLeftIcon';
import ChevronRightIcon from './components/icons/ChevronRightIcon';
import { generateCasingDesign } from './services/geminiService';

const TOTAL_STEPS = 6;

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [results, setResults] = useState<CasingDesignResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleGenerate = async () => {
    if (currentStep !== 5) return;
    setCurrentStep(6);
    setIsLoading(true);
    setError(null);
    setResults(null);
    try {
      const design = await generateCasingDesign(formData);
      setResults(design);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1WellEnvironment formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <Step2Pressures formData={formData} updateFormData={updateFormData} />;
      case 3:
        return <Step3FluidsCement formData={formData} updateFormData={updateFormData} />;
      case 4:
        return <Step4TestsOps formData={formData} updateFormData={updateFormData} />;
      case 5:
        return <Step5CasingOptions formData={formData} updateFormData={updateFormData} />;
      case 6:
        return <Step6Results results={results} isLoading={isLoading} error={error} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400">مساعد تصميم غلاف البئر الذكي</h1>
          <p className="text-lg text-gray-400 mt-2">مدعوم بالذكاء الاصطناعي لتحسين عمليات هندسة الآبار</p>
        </header>
        
        <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS} />

        <main className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 sm:p-8 mt-8 min-h-[500px]">
          {renderStep()}
        </main>
        
        {currentStep <= 5 && (
            <footer className="mt-8 flex justify-between items-center w-full">
                <button
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-md transition-all duration-300"
                >
                    <ChevronRightIcon />
                    <span>السابق</span>
                </button>
                {currentStep < 5 ? (
                    <button
                        onClick={nextStep}
                        className="flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg shadow-md transition-all duration-300"
                    >
                        <span>التالي</span>
                        <ChevronLeftIcon />
                    </button>
                ) : (
                    <button
                        onClick={handleGenerate}
                        className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                    >
                        توليد التصميم
                    </button>
                )}
            </footer>
        )}
        {currentStep === 6 && (
            <footer className="mt-8 flex justify-center items-center w-full">
               <button
                    onClick={() => setCurrentStep(1)}
                    className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg shadow-md transition-all duration-300"
                >
                    البدء من جديد
                </button>
            </footer>
        )}
      </div>
    </div>
  );
};

export default App;
