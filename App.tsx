import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ConductSection } from './components/ConductSection';
import { AcademicSection } from './components/AcademicSection';
import { SummerFilterSection } from './components/SummerFilterSection';
import { AssessmentOverview } from './components/AssessmentOverview';
import { AwardProtectionSection } from './components/AwardProtectionSection';
import { SpecialRegulationsSection } from './components/SpecialRegulationsSection';
import { ImplementationProcess } from './components/ImplementationProcess';
import { Layers } from 'lucide-react';

function App() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans selection:bg-blue-100">
      <main className="max-w-7xl mx-auto px-4 py-8 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl lg:text-3xl font-extrabold text-blue-900 tracking-tight uppercase">
            SỔ GHI ĐIỂM DÀNH CHO THCS & THPT
          </h1>
          <p className="text-slate-500 mt-2 text-base font-medium">
            (Theo thông tư 22)
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Sidebar Navigation - Sticky on Desktop */}
          <div className="w-full lg:w-64 lg:sticky lg:top-8 flex-shrink-0 z-10">
            <Sidebar activeStep={activeStep} onStepClick={setActiveStep} />
          </div>

          {/* Main Content Area */}
          <div className="flex-1 w-full min-w-0">
            {activeStep === 1 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-8 animate-fade-in flex flex-col gap-8">
                
                {/* Main Header Banner */}
                <div className="bg-blue-600 text-white py-4 px-6 rounded-xl text-center shadow-lg shadow-blue-200">
                    <h2 className="font-bold text-lg uppercase tracking-wide">Tóm tắt Thông tư 22</h2>
                </div>

                {/* 1. Forms & 2. Formulas */}
                <AssessmentOverview />

                {/* 3. Classification Levels */}
                <div>
                   <div className="bg-emerald-50/50 p-3 rounded-t-xl border-t border-x border-emerald-100 flex items-center mb-0">
                      <div className="p-1 bg-white rounded shadow-sm mr-2 text-emerald-600">
                         <Layers className="w-4 h-4" />
                      </div>
                      <h2 className="font-bold text-emerald-900 text-lg">3. Bốn Mức Xếp Loại Kết Quả</h2>
                   </div>
                   <div className="flex flex-col gap-6">
                      {/* Conduct (3a) */}
                      <div>
                        <ConductSection />
                      </div>
                      
                      {/* Academic (3b) */}
                      <div>
                        <AcademicSection />
                      </div>
                   </div>
                </div>

                {/* 4. Awards & 5. Promotion */}
                <AwardProtectionSection />

                {/* 6. Special Regulations */}
                <SpecialRegulationsSection />

                {/* 7. Summer Filter */}
                <SummerFilterSection />

              </div>
            ) : (
              <ImplementationProcess />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-400 text-sm">
        <p>© 2024 Education Management System. Based on Circular 22/2021/TT-BGDĐT.</p>
      </footer>
    </div>
  );
}

export default App;