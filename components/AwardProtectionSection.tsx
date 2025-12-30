import React from 'react';
import { Star, ArrowUpCircle, XCircle } from 'lucide-react';

export const AwardProtectionSection: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Section 4 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-amber-50 to-orange-50">
          <h2 className="flex items-center text-lg font-bold text-amber-900">
            <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            </div>
            4. Khen Thưởng Cuối Năm
          </h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="border border-slate-200 rounded-xl p-5 hover:border-amber-200 transition-colors">
              <h3 className="font-bold text-slate-800 mb-2">Danh hiệu "Học sinh Giỏi"</h3>
              <p className="text-sm text-slate-600">
                Kết quả rèn luyện cả năm <span className="font-bold text-red-500">Tốt</span> <span className="text-slate-400 font-bold mx-1">VÀ</span> Kết quả học tập cả năm <span className="font-bold text-red-500">Tốt</span>.
              </p>
           </div>
           <div className="border border-slate-200 rounded-xl p-5 hover:border-amber-200 transition-colors">
              <h3 className="font-bold text-slate-800 mb-2">Danh hiệu "Học sinh Xuất sắc"</h3>
              <p className="text-sm text-slate-600">
                Đạt danh hiệu "Học sinh Giỏi" <span className="text-slate-400 font-bold mx-1">VÀ</span> có ít nhất <span className="font-bold text-red-500">6 môn</span> có ĐTBmcn đạt từ <span className="font-bold text-red-500">9,0 trở lên</span>.
              </p>
           </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-teal-50">
          <h2 className="flex items-center text-lg font-bold text-emerald-900">
            <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
              <ArrowUpCircle className="w-5 h-5 text-emerald-600" />
            </div>
            5. Điều Kiện Lên Lớp, Rèn Luyện Hè & Lưu Ban
          </h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
           {/* Promotion */}
           <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5">
              <h3 className="font-bold text-emerald-800 mb-4 flex items-center">
                 <span className="mr-2">a. Đủ Điều Kiện Lên Lớp</span>
              </h3>
              <p className="text-sm text-emerald-900 mb-3">Học sinh được lên lớp khi đáp ứng <span className="font-bold">đủ cả 3</span> điều kiện sau:</p>
              <ul className="space-y-2 text-sm text-emerald-800">
                 <li className="flex items-start">
                    <span className="text-emerald-500 font-bold mr-2">✓</span>
                    <span>Kết quả rèn luyện cả năm: Từ mức <span className="font-bold text-red-500">Đạt</span> trở lên.</span>
                 </li>
                 <li className="flex items-start">
                    <span className="text-emerald-500 font-bold mr-2">✓</span>
                    <span>Kết quả học tập cả năm: Từ mức <span className="font-bold text-red-500">Đạt</span> trở lên.</span>
                 </li>
                 <li className="flex items-start">
                    <span className="text-emerald-500 font-bold mr-2">✓</span>
                    <span>Số ngày nghỉ học <span className="font-bold text-red-500">không quá 45 buổi</span>.</span>
                 </li>
              </ul>
           </div>

           {/* Retention */}
           <div className="bg-red-50/50 border border-red-100 rounded-xl p-5">
              <h3 className="font-bold text-red-800 mb-4 flex items-center">
                 <span className="mr-2">b. Bị Lưu Ban (Ở lại lớp)</span>
              </h3>
              <p className="text-sm text-red-900 mb-3">Học sinh sẽ ở lại lớp nếu thuộc <span className="font-bold">một trong các</span> trường hợp sau:</p>
              <ul className="space-y-2 text-sm text-red-800">
                 <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Nghỉ học <span className="font-bold text-red-600">quá 45 buổi</span> trong một năm học.</span>
                 </li>
                 <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>KQ rèn luyện cả năm "Chưa đạt" và sau khi rèn luyện hè vẫn là <span className="font-bold text-red-600">"Chưa đạt"</span>.</span>
                 </li>
                 <li className="flex items-start">
                    <XCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>KQ học tập cả năm "Chưa đạt" và sau khi thi lại vẫn là <span className="font-bold text-red-600">"Chưa đạt"</span>.</span>
                 </li>
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};