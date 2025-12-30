import React from 'react';
import { CheckCircle2, Award, TrendingUp, MinusCircle, AlertCircle, Check } from 'lucide-react';

export const ConductSection: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-slate-100 bg-sky-50">
        <h2 className="flex items-center text-lg font-bold text-sky-900">
          <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
             <CheckCircle2 className="w-5 h-5 text-sky-600" />
          </div>
          a. Kết Quả Rèn Luyện (Hạnh kiểm)
        </h2>
      </div>
      
      <div className="p-5 flex-grow flex flex-col gap-4">
        <p className="text-slate-500 text-sm italic mb-1">
          Gồm 4 mức: Tốt, Khá, Đạt, Chưa đạt. Quy tắc xét cả năm:
        </p>

        {/* Good */}
        <div className="relative overflow-hidden bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 transition-all hover:shadow-md hover:border-emerald-200 group">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500 rounded-l-xl group-hover:w-2 transition-all"></div>
          <div className="flex items-start pl-2">
            <Award className="w-5 h-5 text-emerald-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h3 className="text-emerald-900 font-bold text-sm mb-1">Cả năm Tốt:</h3>
              <ul className="text-sm text-slate-700 space-y-1">
                 <li className="flex items-start">
                    <Check className="w-3.5 h-3.5 text-emerald-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Nếu HKII là <span className="font-bold text-red-500">Tốt</span> & HKI từ <span className="font-bold text-red-500">Khá</span> trở lên.</span>
                 </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Fair */}
        <div className="relative overflow-hidden bg-sky-50/50 border border-sky-100 rounded-xl p-4 transition-all hover:shadow-md hover:border-sky-200 group">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-sky-500 rounded-l-xl group-hover:w-2 transition-all"></div>
          <div className="flex items-start pl-2">
             <TrendingUp className="w-5 h-5 text-sky-600 mt-0.5 mr-3 flex-shrink-0" />
             <div>
                <h3 className="text-sky-900 font-bold text-sm mb-2">Cả năm Khá:</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                    <li className="flex items-start">
                       <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mr-2 mt-1.5 flex-shrink-0"></span>
                       <span>Nếu HKII là <span className="font-bold text-red-500">Khá</span> & HKI từ <span className="font-bold text-red-500">Đạt</span> trở lên.</span>
                    </li>
                    <li className="flex items-start">
                       <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mr-2 mt-1.5 flex-shrink-0"></span>
                       <span>Nếu HKII là <span className="font-bold text-red-500">Đạt</span> & HKI <span className="font-bold text-red-500">Tốt</span>.</span>
                    </li>
                    <li className="flex items-start">
                       <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mr-2 mt-1.5 flex-shrink-0"></span>
                       <span>Nếu HKII là <span className="font-bold text-red-500">Tốt</span> & HKI <span className="font-bold text-red-500">Đạt</span> hoặc <span className="font-bold text-red-500">Chưa Đạt</span>.</span>
                    </li>
                </ul>
             </div>
          </div>
        </div>

        {/* Pass */}
        <div className="relative overflow-hidden bg-orange-50/50 border border-orange-100 rounded-xl p-4 transition-all hover:shadow-md hover:border-orange-200 group">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-400 rounded-l-xl group-hover:w-2 transition-all"></div>
          <div className="flex items-start pl-2">
            <MinusCircle className="w-5 h-5 text-orange-500 mt-0.5 mr-3 flex-shrink-0" />
            <div>
                <h3 className="text-orange-900 font-bold text-sm mb-2">Cả năm Đạt:</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                    <li className="flex items-start">
                       <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mr-2 mt-1.5 flex-shrink-0"></span>
                       <span>Nếu HKII là <span className="font-bold text-red-500">Đạt</span> & HKI <span className="font-bold text-red-500">Khá / Đạt / Chưa đạt</span>.</span>
                    </li>
                    <li className="flex items-start">
                       <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mr-2 mt-1.5 flex-shrink-0"></span>
                       <span>Nếu HKII là <span className="font-bold text-red-500">Khá</span> & HKI <span className="font-bold text-red-500">Chưa Đạt</span>.</span>
                    </li>
                </ul>
            </div>
          </div>
        </div>

        {/* Fail */}
        <div className="relative overflow-hidden bg-slate-50 border border-slate-200 rounded-xl p-4 transition-all hover:shadow-md hover:border-slate-300 group">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-slate-400 rounded-l-xl group-hover:w-2 transition-all"></div>
          <div className="flex items-start pl-2">
            <AlertCircle className="w-5 h-5 text-slate-500 mt-0.5 mr-3 flex-shrink-0" />
            <div>
                <h3 className="text-slate-800 font-bold text-sm mb-1">Cả năm Chưa Đạt: <span className="font-normal text-slate-600">Các trường hợp còn lại.</span></h3>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};