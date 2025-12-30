import React from 'react';
import { BookOpen, Check, AlertCircle, ShieldAlert, Zap } from 'lucide-react';

export const AcademicSection: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-slate-100 bg-indigo-50">
        <h2 className="flex items-center text-lg font-bold text-indigo-900">
          <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
             <BookOpen className="w-5 h-5 text-indigo-600" />
          </div>
          b. Kết Quả Học Tập (Học lực)
        </h2>
      </div>

      <div className="p-5 flex-grow flex flex-col gap-6">
        
        {/* Level 1: GOOD */}
        <div className="border border-emerald-200 rounded-xl overflow-hidden shadow-sm">
           <div className="bg-emerald-50 px-4 py-3 flex justify-between items-center border-b border-emerald-100">
              <h3 className="flex items-center text-emerald-800 font-bold text-base">
                 <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-700 flex items-center justify-center text-sm mr-2">1</span>
                 Mức TỐT (Xuất sắc)
              </h3>
              <span className="bg-emerald-200 text-emerald-800 text-xs font-bold px-2 py-1 rounded-full">CHUẨN 100%</span>
           </div>
           <div className="p-4 bg-white">
              <ul className="space-y-2 text-sm text-slate-700">
                 <li className="flex items-start">
                    <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Môn Nhận xét: Tất cả <span className="font-bold text-emerald-700">Đạt</span>.</span>
                 </li>
                 <li className="flex items-start">
                    <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Môn Điểm số: Tất cả <span className="font-bold text-emerald-700">≥ 6,5</span>.</span>
                 </li>
                 <li className="flex items-start">
                    <Check className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Môn mũi nhọn: Ít nhất <span className="font-bold text-emerald-700">6 môn ≥ 8,0</span>.</span>
                 </li>
              </ul>
           </div>
        </div>

        {/* Level 2: FAIR */}
        <div className="border-t-4 border-sky-500 rounded-xl shadow-sm overflow-hidden bg-white">
            <div className="px-4 py-3 bg-white border-b border-slate-100">
               <h3 className="flex items-center text-sky-800 font-bold text-base">
                 <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center text-sm mr-2">2</span>
                 Mức KHÁ
              </h3>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
               {/* Case A */}
               <div className="bg-sky-50 rounded-lg p-3 border border-sky-100">
                  <div className="flex items-center gap-2 mb-2">
                     <span className="text-xs font-bold bg-white text-sky-600 px-1.5 py-0.5 rounded border border-sky-200">TH A</span>
                     <span className="text-sm font-bold text-slate-700">Đạt chuẩn</span>
                  </div>
                  <ul className="space-y-1 text-sm text-slate-600 pl-1">
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-400"></div> Môn NX: Tất cả Đạt.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-400"></div> Tất cả môn <span className="font-bold">≥ 5,0</span>.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-400"></div> 6 môn <span className="font-bold">≥ 6,5</span>.</li>
                  </ul>
               </div>
               
               {/* Case B */}
               <div className="bg-orange-50 rounded-lg p-3 border border-orange-100">
                  <div className="flex items-center gap-2 mb-2">
                     <span className="text-xs font-bold bg-white text-orange-600 px-1.5 py-0.5 rounded border border-orange-200">TH B</span>
                     <span className="text-sm font-bold text-orange-800">Vé vớt (Tốt lỗi)</span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">
                     Các môn khác đủ chuẩn TỐT, nhưng bị <span className="font-bold text-red-500">1 môn</span> rơi vào <span className="font-bold">3,5 → dưới 5.0</span> hoặc <span className="font-bold text-red-500">CĐ</span>.
                  </p>
                  <p className="text-xs text-orange-600 italic bg-white/50 p-1.5 rounded">
                     Ví dụ: Giỏi hết nhưng Sử 4.5
                  </p>
               </div>
            </div>
        </div>

        {/* Level 3: PASS */}
        <div className="border-t-4 border-orange-500 rounded-xl shadow-sm overflow-hidden bg-white">
            <div className="px-4 py-3 bg-white border-b border-slate-100">
               <h3 className="flex items-center text-orange-800 font-bold text-base">
                 <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm mr-2">3</span>
                 Mức ĐẠT (Trung bình)
              </h3>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
               {/* Case A */}
               <div className="bg-orange-50/50 rounded-lg p-3 border border-orange-100">
                  <div className="flex items-center gap-2 mb-2">
                     <span className="text-xs font-bold bg-white text-orange-600 px-1.5 py-0.5 rounded border border-orange-200">TH A</span>
                     <span className="text-sm font-bold text-slate-700">Đạt chuẩn</span>
                  </div>
                  <ul className="space-y-1 text-sm text-slate-600 pl-1">
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div> Tối đa 1 môn NX là CĐ.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div> 6 môn <span className="font-bold">≥ 5,0</span>.</li>
                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div> Không môn nào <span className="font-bold text-red-500">&lt; 3,5</span>.</li>
                  </ul>
               </div>
               
               {/* Case B */}
               <div className="bg-rose-50 rounded-lg p-3 border border-rose-100">
                  <div className="flex items-center gap-2 mb-2">
                     <span className="text-xs font-bold bg-white text-rose-600 px-1.5 py-0.5 rounded border border-rose-200">TH B</span>
                     <span className="text-sm font-bold text-rose-800">Vé vớt (Khá lỗi)</span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">
                     Đủ chuẩn Tốt/Khá nhưng có <span className="font-bold text-red-500">1 môn</span> bị điểm liệt (&lt; 3,5).
                  </p>
                  <p className="text-xs text-rose-600 italic bg-white/50 p-1.5 rounded">
                     Ví dụ: Điểm toàn 7.0 (chuẩn Khá), nhưng môn Toán bị 3.4 (Chưa đạt)-{'>'} vớt lên Đạt
                  </p>
               </div>
            </div>
        </div>

        {/* Level 4: FAIL */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
           <h3 className="flex items-center text-slate-700 font-bold text-base mb-3">
              <AlertCircle className="w-5 h-5 mr-2 text-slate-500" />
              4. MỨC CHƯA ĐẠT
           </h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white p-2 rounded border border-slate-200 text-sm text-slate-600 flex items-center">
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2 flex-shrink-0"></div> Không đủ 6 môn ≥ 5.0
              </div>
              <div className="bg-white p-2 rounded border border-slate-200 text-sm text-slate-600 flex items-center">
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2 flex-shrink-0"></div> Có từ 2 môn NX là CĐ
              </div>
              <div className="bg-white p-2 rounded border border-slate-200 text-sm text-slate-600 flex items-start sm:col-span-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2 mt-1 flex-shrink-0"></div> 
                 <span>Có từ 2 môn &lt; 3.5 <span className="font-bold text-red-600">HOẶC</span> Chỉ 1 môn &lt; 3.5 nhưng các môn còn lại không đủ chuẩn từ KHÁ trở lên</span>
              </div>
           </div>
        </div>

        {/* TIPS */}
        <div className="bg-amber-100/50 border border-amber-200 rounded-xl p-5">
           <h3 className="flex items-center text-amber-800 font-bold text-base mb-4">
              <Zap className="w-5 h-5 mr-2 fill-amber-500 text-amber-600" />
              Mẹo nhớ nhanh
           </h3>
           <div className="space-y-3">
              <div className="bg-white p-3 rounded-lg border border-amber-100 shadow-sm">
                 <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                       <Check className="w-3 h-3" />
                    </div>
                    <div>
                       <span className="font-bold text-emerald-800 block mb-0.5">Muốn Tốt:</span>
                       <span className="text-sm text-slate-700">Phải toàn diện. Không môn nào dưới 6.5.</span>
                    </div>
                 </div>
              </div>

              <div className="bg-white p-3 rounded-lg border border-amber-100 shadow-sm">
                 <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                       <AlertCircle className="w-3 h-3" />
                    </div>
                    <div>
                       <span className="font-bold text-sky-800 block mb-0.5">Muốn Khá:</span>
                       <span className="text-sm text-slate-700">Tuyệt đối không điểm liệt (&lt;3.5). Nếu 1 môn thấp (3.5-6.5), các môn khác phải gánh (chuẩn Tốt).</span>
                    </div>
                 </div>
              </div>

              <div className="bg-white p-3 rounded-lg border border-amber-100 shadow-sm">
                 <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                       <ShieldAlert className="w-3 h-3" />
                    </div>
                    <div>
                       <span className="font-bold text-rose-800 block mb-0.5">Muốn Đạt:</span>
                       <span className="text-sm text-slate-700">Cố gắng đừng bị điểm liệt. Nếu bị 1 môn liệt, các môn khác phải gánh (chuẩn Khá trở lên) mới được vớt.</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};