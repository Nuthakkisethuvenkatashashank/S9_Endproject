import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '../components/StepIndicator';
import ServiceSelector from '../components/ServiceSelector';
import DateTimePicker from '../components/DateTimePicker';
import UserForm from '../components/UserForm';

export default function Booking() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    { component: ServiceSelector, title: 'Select Service' },
    { component: DateTimePicker, title: 'Select Date & Time' },
    { component: UserForm, title: 'Your Details' },
  ];

  const CurrentComponent = steps[currentStep].component;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    } else {
      // Go to confirmation page
      navigate('/confirmation');
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    } else {
      // Navigate to home when clicking back on first step
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <StepIndicator currentStep={currentStep + 1} totalSteps={steps.length} />

      <div className="py-8">
        <CurrentComponent onNext={handleNext} onPrev={handlePrev} />
      </div>
    </div>
  );
}
