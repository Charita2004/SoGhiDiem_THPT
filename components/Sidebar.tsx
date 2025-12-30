import React from 'react';
import { BookText, ClipboardList } from 'lucide-react';

interface SidebarProps {
  activeStep: number;
  onStepClick: (step: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeStep, onStepClick }) => {
  const steps = [
    { id: 1, label: "Thông tư 22", icon: BookText },
    { id: 2, label: "Quy trình thực hiện", icon: ClipboardList },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
      <nav>
        <ul className="space-y-2">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            
            return (
              <li key={step.id}>
                <button
                  onClick={() => onStepClick(step.id)}
                  className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg mr-3 transition-colors ${
                      isActive ? 'bg-white/20' : 'bg-slate-100 group-hover:bg-slate-200'
                  }`}>
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-700'}`} />
                  </div>
                  <span className="text-sm font-semibold">{step.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};