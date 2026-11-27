import React from 'react';
import { GraduationCap, HeartPulse, PhoneCall } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#061A36] text-blue-100/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-[#003B73] border border-white/15 flex items-center justify-center overflow-hidden">
                <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-[#D71920]" />
                <GraduationCap className="w-5 h-5 text-white relative z-10" />
              </div>
              <div>
                <div className="font-display font-extrabold text-white text-base">
                  Trường Đại học Gia Định (GDU)
                </div>
                <div className="text-xs text-blue-200/75">
                  Cổng Tư vấn Học tập • Khoa Khoa học Sức khỏe
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-blue-100/70 max-w-md">
              Đồng hành cùng sinh viên ngành Răng Hàm Mặt, Điều dưỡng và Kỹ thuật Phục hồi chức năng
              theo triết lý giáo dục <em>“Chọn lọc – Ứng dụng – Đại chúng”</em>.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs sm:text-sm">
            <div className="font-display font-bold text-white mb-3">Điều hướng nhanh</div>
            <a href="#so-cuu" className="block hover:text-white transition-colors">
              • Biện pháp Sơ cứu Khẩn cấp
            </a>
            <a href="#tu-van-hoc-tap" className="block hover:text-white transition-colors">
              • Tư vấn Học tập Răng Hàm Mặt, Điều dưỡng, PHCN
            </a>
            <a href="#phong-chong-dot-quy" className="block hover:text-white transition-colors">
              • Chiến dịch Cổ động Phòng chống Đột quỵ
            </a>
            <a href="#rang-mieng-cong-dong" className="block hover:text-white transition-colors">
              • Chăm sóc Răng miệng & Sức khỏe Cộng đồng
            </a>
          </div>

          <div className="md:col-span-3">
            <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/12">
              <div className="flex items-center gap-2 text-xs font-bold text-[#ff8589] uppercase tracking-wider">
                <HeartPulse className="w-4 h-4" />
                Hỗ trợ Khẩn cấp
              </div>
              <p className="mt-2 text-xs text-blue-100/75 leading-relaxed">
                Thông tin y tế trên website phục vụ mục đích học tập & nâng cao nhận thức cộng đồng.
              </p>
              <a
                href="tel:115"
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D71920] hover:bg-[#EF2B32] text-white text-xs font-bold transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                Gọi Cấp cứu 115
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/60">
          <p>© {new Date().getFullYear()} GDU Health Sciences Portal — Dành cho Sinh viên Đại học Gia Định.</p>
          <p>Sẵn sàng triển khai trên Vercel</p>
        </div>
      </div>
    </footer>
  );
};
