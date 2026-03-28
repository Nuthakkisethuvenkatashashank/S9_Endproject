import React from 'react';

export default function StepIndicator({ currentStep, totalSteps = 3 }) {
  const steps = ['Service', 'Date & Time', 'Details', 'Confirm'];

  return (
    <div className="w-full py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.slice(0, totalSteps).map((step, index) => (
            <div key={index} className="flex items-center flex-1">
              {/* Step Circle */}
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-all
                  ${index < currentStep
                    ? 'bg-secondary-500 text-white'
                    : index === currentStep
                    ? 'bg-primary-500 text-white ring-4 ring-primary-200 animate-pulse'
                    : 'bg-gray-200 text-gray-600'
                  }`}
              >
                {index < currentStep ? '✓' : index + 1}
              </div>

              {/* Label */}
              <span
                className={`ml-3 font-semibold transition-colors
                  ${index <= currentStep ? 'text-gray-800' : 'text-gray-400'}`}
              >
                {step}
              </span>

              {/* Connector Line */}
              {index < steps.slice(0, totalSteps).length - 1 && (
                <div
                  className={`flex-1 h-1 mx-4 rounded-full transition-colors
                    ${index < currentStep ? 'bg-secondary-500' : 'bg-gray-200'}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-8 bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
