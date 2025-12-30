import React from 'react';
import { Bookmark, Accessibility, UserCheck } from 'lucide-react';

export const SpecialRegulationsSection: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-violet-50 to-purple-50">
          <h2 className="flex items-center text-lg font-bold text-violet-900">
            <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
              <Bookmark className="w-5 h-5 text-violet-600" />
            </div>
            6. Quy Định Cho Các Trường Hợp Đặc Biệt
          </h2>
        </div>
        
        <div className="p-6 grid grid-cols-1 gap-4">
            <div className="border border-slate-200 rounded-xl p-4 flex gap-4">
                <div className="bg-slate-50 p-3 rounded-lg h-fit">
                    <UserCheck className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-slate-800 mb-1">Học sinh được miễn học phần thực hành (Điều 10)</h3>
                    <div className="text-xs sm:text-sm text-slate-600 space-y-1">
                        <p><span className="font-semibold text-slate-700">Đối tượng:</span> Học sinh bị bệnh mãn tính, khuyết tật, tai nạn.</p>
                        <p><span className="font-semibold text-slate-700">Cách đánh giá:</span> Được <span className="font-bold text-red-500">miễn phần thực hành</span> nhưng phải tham gia kiểm tra bằng nội dung lý thuyết để có đủ điểm.</p>
                    </div>
                </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 flex gap-4">
                <div className="bg-slate-50 p-3 rounded-lg h-fit">
                    <Accessibility className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-slate-800 mb-1">Học sinh khuyết tật (Điều 11)</h3>
                    <div className="text-xs sm:text-sm text-slate-600 space-y-1">
                        <p><span className="font-semibold text-slate-700">Giáo dục hòa nhập:</span> Được đánh giá như học sinh bình thường nhưng có <span className="font-bold text-red-500">giảm nhẹ yêu cầu</span>.</p>
                        <p><span className="font-semibold text-slate-700">Xét lên lớp:</span> Hiệu trưởng sẽ căn cứ vào kết quả đánh giá riêng này để quyết định.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};