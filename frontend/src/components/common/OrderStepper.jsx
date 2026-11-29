import React from 'react';
import { Check } from 'lucide-react';

export default function OrderStepper({ currentStep = 2 }) {
  const steps = [
    { number: 1, label: 'Pilih bibit' },
    { number: 2, label: 'Isi data' },
    { number: 3, label: 'Kirim WhatsApp' },
    { number: 4, label: 'Selesai' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto my-6 px-4">
      <div className="flex items-center justify-between relative">
        
        {/* Background Connecting Line */}
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[2px] bg-stone-300 -z-0" />

        {steps.map((s) => {
          const isCompleted = currentStep > s.number;
          const isCurrent = currentStep === s.number;

          return (
            <div key={s.number} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-200 ${
                  isCompleted
                    ? 'bg-[#1B4D3E] text-white ring-4 ring-[#F9F7F2]'
                    : isCurrent
                    ? 'bg-[#B93826] text-white ring-4 ring-[#F9F7F2] shadow-sm'
                    : 'bg-stone-200 text-stone-600 ring-4 ring-[#F9F7F2]'
                }`}
              >
                {isCompleted ? <Check className="w-5 h-5 stroke-[2.5]" /> : s.number}
              </div>
              <span
                className={`mt-1.5 sm:mt-2 text-[10px] sm:text-xs md:text-sm font-medium text-center max-w-[68px] sm:max-w-none leading-tight ${
                  isCurrent ? 'text-stone-900 font-bold' : 'text-stone-600'
                }`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
