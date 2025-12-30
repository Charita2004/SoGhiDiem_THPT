import React from 'react';
import { Filter } from 'lucide-react';

export const SummerFilterSection: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
       <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-rose-50 to-pink-50">
        <h2 className="flex items-center text-lg font-bold text-rose-900">
          <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
             <Filter className="w-5 h-5 text-rose-600" />
          </div>
          7. Tiêu Chí Để Hệ Thống Tự Lọc Ra Học Sinh Cần Xem Xét Hè
        </h2>
      </div>

      <div className="p-5">
        <p className="text-slate-600 text-sm mb-4">Để phần mềm có thể tự động sàng lọc, các quy tắc sau sẽ được áp dụng:</p>

        <div className="grid grid-cols-1 gap-3">
            {/* Rule 1 */}
            <div className="bg-rose-50/50 border-l-4 border-rose-400 p-4 rounded-r-xl">
               <p className="text-sm text-slate-800">
                  Lọc danh sách "Rèn Luyện Hạnh Kiểm Trong Hè": KQ rèn luyện cả năm = <span className="font-bold text-rose-600">"Chưa đạt"</span>.
               </p>
            </div>

            {/* Rule 2 */}
            <div className="bg-rose-50/50 border-l-4 border-rose-400 p-4 rounded-r-xl">
               <p className="text-sm text-slate-800">
                  Lọc danh sách "Thi Lại Môn Học": (KQ rèn luyện ≥ "Đạt") VÀ (KQ học tập = <span className="font-bold text-rose-600">"Chưa đạt"</span>).
               </p>
            </div>

            {/* Rule 3 */}
            <div className="bg-rose-50/50 border-l-4 border-rose-400 p-4 rounded-r-xl">
               <p className="text-sm text-slate-800">
                  Lọc danh sách "Lưu Ban Trực Tiếp": Số buổi nghỉ học trong năm <span className="font-bold text-rose-600">&gt; 45</span>.
               </p>
            </div>
        </div>
      </div>
    </div>
  );
};