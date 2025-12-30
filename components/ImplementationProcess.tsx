import React from 'react';
import { PlayCircle } from 'lucide-react';

export const ImplementationProcess: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex flex-col gap-8">
        <div className="bg-blue-600 text-white py-4 px-6 rounded-xl text-center shadow-lg shadow-blue-200 uppercase font-bold text-lg">
            Quy trình thực hiện
        </div>

        <div className="relative border-l-2 border-blue-100 ml-4 md:ml-6 space-y-12 pb-12">
            {/* Step 1 */}
            <div className="relative pl-8 md:pl-12">
                <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm border-4 border-slate-50">1</div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 pt-1">LIÊN KẾT CSDL NGÀNH</h3>
                
                <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-4">
                    <div className="p-4 border-b border-slate-100 bg-blue-50/30">
                        <h4 className="font-bold text-blue-800 text-sm mb-1">1. Tại sao cần liên kết CSDL ngành</h4>
                        <p className="text-sm text-slate-600">Cần liên kết CSDL ngành thì mới có dữ liệu giáo viên, học sinh, xếp lớp, phân công giảng dạy để thực hiện Sổ ghi điểm.</p>
                    </div>
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                        <h4 className="font-bold text-blue-800 text-sm mb-2">2. Cần lưu ý gì</h4>
                        <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                            <li>Cần đảm bảo dữ liệu trên CSDL ngành chính xác.</li>
                            <li><span className="font-bold text-red-600">Phải đăng nhập bằng tài khoản admin</span> để liên kết dữ liệu.</li>
                        </ul>
                    </div>
                    <div className="p-4 flex flex-col sm:flex-row justify-between items-center bg-blue-50/30">
                        <h4 className="font-bold text-blue-800 text-sm mb-2 sm:mb-0">3. Xem thao tác mẫu</h4>
                        <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            <PlayCircle className="w-4 h-4 fill-current" /> Xem thao tác
                        </button>
                    </div>
                </div>
            </div>

            {/* Step 2 */}
            <div className="relative pl-8 md:pl-12">
                <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm border-4 border-slate-50">2</div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 pt-1">GIÁO VIÊN ĐĂNG NHẬP VÀ CHỌN SỔ GHI ĐIỂM</h3>
                
                <div className="bg-slate-50 rounded-xl border-l-4 border-blue-400 p-4 flex flex-col sm:flex-row justify-between items-center shadow-sm">
                    <div className="mb-3 sm:mb-0">
                        <h4 className="font-bold text-blue-800 text-sm">Thao tác</h4>
                    </div>
                    <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        <PlayCircle className="w-4 h-4 fill-current" /> Xem thao tác
                    </button>
                </div>
            </div>

            {/* Step 3 */}
            <div className="relative pl-8 md:pl-12">
                <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm border-4 border-slate-50">3</div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h3 className="text-lg font-bold text-slate-800 pt-1">BẮT ĐẦU SỬ DỤNG SỔ GHI ĐIỂM</h3>
                    <div className="flex gap-2">
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-bold">Thông tư 22</span>
                        <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">Thông tư 27</span>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Semester 1 */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                        <div className="bg-sky-50 px-4 py-2 border-b border-sky-100">
                            <h4 className="font-bold text-sky-900">Học kỳ 1</h4>
                        </div>
                        <div className="p-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_auto] gap-4 items-center">
                                <span className="text-sm font-bold text-blue-600">GV bộ môn:</span>
                                <span className="text-sm text-slate-700">Nhập điểm kiểm tra đánh giá thường xuyên, điểm giữa kỳ, điểm cuối kỳ của lớp mình phụ trách.</span>
                                <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap">Xem giao diện</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_auto] gap-4 items-center border-t border-slate-100 pt-4">
                                <span className="text-sm font-bold text-blue-600">GV chủ nhiệm:</span>
                                <span className="text-sm text-slate-700">Nhập kết quả rèn luyện (Hạnh kiểm) của lớp mình phụ trách.</span>
                                <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap">Xem giao diện</button>
                            </div>
                            <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded-r-lg">
                                <h5 className="text-sm font-bold text-amber-800 mb-1">Lưu ý:</h5>
                                <ol className="list-decimal list-inside text-xs sm:text-sm text-slate-700 space-y-1">
                                    <li>Giáo viên bộ môn: Cuối kỳ 1 phải xem xét kỹ, đã nhập đầy đủ và chính xác điểm của lớp mình phụ trách hay chưa. Chính xác rồi thì phải <span className="font-bold text-red-500">khóa sổ điểm</span> để có thực hiện quy trình "Sổ theo dõi và đánh giá học sinh" & "Học bạ số".</li>
                                    <li>Giáo viên chủ nhiệm cũng vậy. Cũng phải <span className="font-bold text-red-500">khóa sổ điểm</span> của lớp mình.</li>
                                </ol>
                            </div>
                        </div>
                    </div>

                    {/* Semester 2 */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                        <div className="bg-sky-50 px-4 py-2 border-b border-sky-100">
                            <h4 className="font-bold text-sky-900">Học kỳ 2</h4>
                        </div>
                        <div className="p-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_auto] gap-4 items-center">
                                <span className="text-sm font-bold text-blue-600">GV bộ môn:</span>
                                <span className="text-sm text-slate-700">Nhập điểm kiểm tra đánh giá thường xuyên, điểm giữa kỳ, điểm cuối kỳ của lớp mình phụ trách.</span>
                                <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap">Xem giao diện</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_auto] gap-4 items-center border-t border-slate-100 pt-4">
                                <span className="text-sm font-bold text-blue-600">GV chủ nhiệm:</span>
                                <div className="text-sm text-slate-700">
                                    <p>Cập nhật kết quả rèn luyện của học kỳ 2. Cũng như xem kết quả tổng kết cả năm, xét lên lớp, lưu ban, thi lại, rèn luyện lại cho học sinh.</p>
                                    <p className="text-xs text-slate-500 italic mt-1">Lưu ý: Việc lên lớp, lưu ban, thi lại, rèn luyện lại thì hệ thống sẽ tự động chạy theo quy định trong thông tư 22.</p>
                                </div>
                                <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap">Xem giao diện</button>
                            </div>
                            <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded-r-lg">
                                <h5 className="text-sm font-bold text-amber-800 mb-1">Lưu ý:</h5>
                                <ol className="list-decimal list-inside text-xs sm:text-sm text-slate-700 space-y-1">
                                    <li>Giáo viên bộ môn: Cuối năm học phải xem xét kỹ, đã nhập đầy đủ và chính xác điểm của lớp mình phụ trách hay chưa. Chính xác rồi thì phải <span className="font-bold text-red-500">khóa sổ điểm</span> để nhà trường thực hiện quy trình xét duyệt lên lớp.</li>
                                    <li>Giáo viên chủ nhiệm cũng vậy. Cũng phải <span className="font-bold text-red-500">khóa sổ điểm</span> của lớp mình để hoàn tất năm học.</li>
                                </ol>
                            </div>
                        </div>
                    </div>

                    {/* Summer */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                        <div className="bg-sky-50 px-4 py-2 border-b border-sky-100 flex justify-between items-center">
                            <h4 className="font-bold text-sky-900">Sau khi thi lại, rèn luyện lại trong hè</h4>
                            <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap">Xem giao diện</button>
                        </div>
                        <div className="p-4 space-y-4">
                            <p className="text-sm text-slate-700">Sau khi có kết quả cả năm =&gt; Hệ thống tự động lọc ra các bạn thuộc diện thi lại, rèn luyện lại.</p>
                            <p className="text-sm text-slate-700">Sau khi có kết quả thi lại, rèn luyện lại =&gt; Giáo viên tiến hành nhập điểm cho học sinh =&gt; Hệ thống sẽ tự động tính toán và cho ra kết quả học sinh này được lên lớp hay lưu ban.</p>
                            
                            <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded-r-lg">
                                <h5 className="text-sm font-bold text-amber-800 mb-1">Lưu ý:</h5>
                                <p className="text-xs sm:text-sm text-slate-700">
                                    Giáo viên chủ nhiệm cũng cần khóa sổ cho phần thi lại, rèn luyện lại này =&gt; Điều kiện cần để thực hiện Sổ theo dõi & đánh giá học sinh; Học bạ số.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
