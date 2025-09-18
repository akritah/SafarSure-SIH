import React from 'react';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  progress: number;
  currentStep: number;
  totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, currentStep, totalSteps }) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="relative mb-8">
        <div className="flex items-center justify-between">
          {Array.from({ length: totalSteps }, (_, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            
            return (
              <div key={stepNumber} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 ${
                    isCompleted
                      ? 'bg-green-500 text-white scale-110 shadow-lg'
                      : isCurrent
                      ? 'bg-gradient-to-r from-orange-400 to-green-500 text-white scale-110 shadow-lg animate-pulse'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    stepNumber
                  )}
                </div>
                <div className="mt-2 text-center">
                  <p className={`text-xs font-medium ${
                    isCompleted || isCurrent ? 'text-gray-800' : 'text-gray-500'
                  }`}>
                    Step {stepNumber}
                  </p>
                  <p className={`text-xs ${
                    isCompleted || isCurrent ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {stepNumber === 1 && 'Personal'}
                    {stepNumber === 2 && 'Medical'}
                    {stepNumber === 3 && 'Preferences'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Progress Line */}
        <div className="absolute top-6 left-6 right-6 h-1 bg-gray-200 rounded-full -z-10">
          <div
            className="h-full bg-gradient-to-r from-orange-400 to-green-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* Progress Percentage */}
      <div className="text-center mb-4">
        <div className="inline-flex items-center px-4 py-2 bg-white/30 backdrop-blur-md rounded-full border border-white/20">
          <span className="text-sm font-medium text-gray-700">
            Progress: {Math.round(progress)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;