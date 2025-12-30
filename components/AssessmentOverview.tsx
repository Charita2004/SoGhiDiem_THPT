import React from 'react';
import { Calculator, ClipboardList, Table2 } from 'lucide-react';

export const AssessmentOverview: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Section 1 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50">
          <h2 className="flex items-center text-lg font-bold text-blue-900">
            <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
              <ClipboardList className="w-5 h-5 text-blue-600" />
            </div>
            1. Hình Thức và Môn Đánh Giá
          </h2>
        </div>
        <div className="p-6">
          <p className="text-slate-600 text-sm mb-4">
            Thông tư phân loại các môn học thành 2 nhóm với hình thức đánh giá riêng biệt:
          </p>
          
          <div className="overflow-hidden border border-slate-200 rounded-xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4 w-1/4">Nhóm Môn Học</th>
                  <th className="p-4 w-1/2">Các Môn Cụ Thể</th>
                  <th className="p-4 w-1/4">Mức Đánh Giá</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50/50">
                  <td className="p-4 align-top">
                    <span className="font-bold text-slate-800 block">Nhóm 1:</span>
                    <span className="text-slate-500 text-xs">Đánh giá bằng nhận xét</span>
                  </td>
                  <td className="p-4 text-slate-700">
                    <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm">
                      <li>Giáo dục thể chất</li>
                      <li>Nghệ thuật (Âm nhạc, Mĩ thuật)</li>
                      <li>Hoạt động trải nghiệm, hướng nghiệp</li>
                      <li>Nội dung giáo dục của địa phương</li>
                    </ul>
                  </td>
                  <td className="p-4 font-bold text-red-600 bg-red-50/30">
                    Đạt (Đ) / Chưa đạt (CĐ)
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="p-4 align-top">
                    <span className="font-bold text-slate-800 block">Nhóm 2:</span>
                    <span className="text-slate-500 text-xs">Đánh giá bằng nhận xét kết hợp điểm số</span>
                  </td>
                  <td className="p-4 text-slate-700 text-xs sm:text-sm">
                    Các môn học còn lại trong chương trình
                  </td>
                  <td className="p-4 text-slate-800 bg-slate-50/30">
                    <div className="space-y-1">
                      <div className="font-medium">Điểm trung bình môn học kỳ</div>
                      <div className="font-medium">Điểm trung bình môn cả năm</div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs mr-2">i</span>
              Các đầu điểm thành phần (Đối với Nhóm 2)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-sky-50 border border-sky-100 rounded-xl p-4">
                <h5 className="font-bold text-sky-800 text-sm mb-2 flex items-center">
                  <span className="w-5 h-5 rounded-full bg-sky-200 text-sky-700 flex items-center justify-center text-[10px] mr-2">a</span>
                  Đánh giá thường xuyên (ĐĐGtx)
                </h5>
                <div className="space-y-2 text-xs text-sky-900">
                  <div className="flex justify-between border-b border-sky-100 pb-1">
                    <span>Môn có đến 35 tiết/năm</span>
                    <span className="font-bold text-red-500">2 ĐĐGtx</span>
                  </div>
                  <div className="flex justify-between border-b border-sky-100 pb-1">
                    <span>Môn có 36-70 tiết/năm</span>
                    <span className="font-bold text-red-500">3 ĐĐGtx</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Môn có trên 70 tiết/năm</span>
                    <span className="font-bold text-red-500">4 ĐĐGtx</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
                <h5 className="font-bold text-indigo-800 text-sm mb-2 flex items-center">
                  <span className="w-5 h-5 rounded-full bg-indigo-200 text-indigo-700 flex items-center justify-center text-[10px] mr-2">b</span>
                  Đánh giá định kỳ
                </h5>
                <div className="space-y-3">
                  <div className="bg-white p-2 rounded border border-indigo-100 text-xs text-indigo-900">
                    <span className="font-bold">01 điểm giữa kỳ (ĐĐGgk)</span>
                    <div className="text-indigo-400 text-[10px]">Hệ số 2</div>
                  </div>
                  <div className="bg-white p-2 rounded border border-indigo-100 text-xs text-indigo-900">
                    <span className="font-bold">01 điểm cuối kỳ (ĐĐGck)</span>
                    <div className="text-indigo-400 text-[10px]">Hệ số 3</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-violet-50">
          <h2 className="flex items-center text-lg font-bold text-indigo-900">
            <div className="p-1.5 bg-white rounded-lg shadow-sm mr-3">
              <Calculator className="w-5 h-5 text-indigo-600" />
            </div>
            2. Công Thức Tính Điểm & Quy Tắc Làm Tròn
          </h2>
        </div>
        <div className="p-6 flex flex-col gap-4">
          
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
             <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Điểm Trung Bình Môn Học Kỳ (ĐTBmhk)</h4>
             <div className="flex items-center justify-center py-2 overflow-x-auto">
                <div className="flex items-center gap-3 text-slate-800 text-sm md:text-base font-medium whitespace-nowrap">
                   <span className="text-red-600 font-bold">ĐTBmhk</span>
                   <span>=</span>
                   <div className="flex flex-col items-center">
                      <div className="border-b-2 border-slate-800 px-2 pb-1 mb-1 text-center">
                         (Tổng <span className="text-red-600 font-bold">ĐĐGtx</span> + 2 × <span className="text-red-600 font-bold">ĐĐGgk</span> + 3 × <span className="text-red-600 font-bold">ĐĐGck</span>)
                      </div>
                      <div className="text-slate-600 text-sm">
                         (Số lượng <span className="text-red-600 font-bold">ĐĐGtx</span> + 5)
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
             <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Điểm Trung Bình Môn Cả Năm (ĐTBmcn)</h4>
             <div className="flex items-center justify-center py-2">
                <div className="flex items-center gap-3 text-slate-800 text-sm md:text-base font-medium">
                   <span className="text-red-600 font-bold">ĐTBmcn</span>
                   <span>=</span>
                   <div className="flex flex-col items-center">
                      <div className="border-b-2 border-slate-800 px-4 pb-1 mb-1 text-center">
                         (<span className="text-red-600 font-bold">ĐTBmhkI</span> + 2 × <span className="text-red-600 font-bold">ĐTBmhkII</span>)
                      </div>
                      <div className="text-slate-600 text-sm">3</div>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start">
             <div className="bg-amber-100 text-amber-600 p-1 rounded-full mr-2 mt-0.5">
               <span className="block w-4 h-4 text-center text-xs font-bold">i</span>
             </div>
             <p className="text-sm text-amber-900">
               <span className="font-bold">Quy tắc làm tròn:</span> Tất cả điểm trung bình được làm tròn đến <span className="font-bold text-red-600">một chữ số thập phân</span>.
             </p>
          </div>

        </div>
      </div>
    </div>
  );
};