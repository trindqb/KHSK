import React from 'react';
import {
  Sparkles,
  CheckCircle2,
  Smile,
  Users,
  ShieldCheck,
  Activity,
  Heart,
} from 'lucide-react';
import { ORAL_CARE_RULES, COMMUNITY_HEALTH_PILLARS } from '../data/healthData';
import { AppleReveal, ScrollChapter } from './AppleMotion';

export const OralAndCommunitySection: React.FC = () => {
  return (
    <ScrollChapter
      id="rang-mieng-cong-dong"
      className="py-24 sm:py-32 bg-gradient-to-b from-white via-[#F4F7FB] to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Oral Care */}
        <AppleReveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#003B73]/10 text-[#003B73] text-xs font-bold uppercase tracking-wider mb-4">
            <Smile className="w-3.5 h-3.5" />
            Chăm sóc Răng miệng & Sức khỏe Cộng đồng
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#061A36] leading-[1.12]">
            Nụ cười khỏe mạnh.
            <br />
            <span className="text-[#003B73]">Cộng đồng văn minh, bền vững.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Sức khỏe răng miệng có mối liên hệ mật thiết với bệnh lý tim mạch và đột quỵ. Nắm vững
            chuẩn chăm sóc nha khoa và dự phòng cộng đồng là hành trang cốt lõi của sinh viên GDU.
          </p>
        </AppleReveal>

        {/* Oral Care Visual Feature + 3 Rule Cards */}
        <AppleReveal delay={0.06} className="mt-10 grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200/85 shadow-[0_14px_40px_rgba(0,59,115,0.08)] bg-white flex flex-col">
            <div className="relative aspect-[4/3] lg:flex-1 overflow-hidden">
              <img
                src="/images/oral-care-bass.jpg"
                alt="Kỹ thuật chải răng Bass cải tiến 45 độ chuẩn Nha khoa"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#003B73]/90 text-white text-[11px] font-bold backdrop-blur-md">
                Minh họa chuẩn Nha khoa • Góc 45°
              </div>
            </div>
            <div className="p-5 bg-gradient-to-r from-[#003B73] to-[#061A36] text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
                  Quy tắc vàng chăm sóc răng miệng
                </p>
                <p className="font-display font-bold text-base mt-0.5">
                  Chải răng Bass 45° + Chỉ nha khoa
                </p>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#D71920] text-white font-display font-extrabold text-sm shrink-0">
                2–2–2
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {ORAL_CARE_RULES.map((rule) => (
              <div
                key={rule.id}
                className="h-full p-5 rounded-3xl bg-white border border-slate-200/85 shadow-[0_10px_30px_rgba(0,59,115,0.05)] hover:shadow-[0_16px_40px_rgba(0,59,115,0.1)] hover:border-[#003B73]/30 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#003B73]/8 text-[#003B73] text-[10px] font-bold uppercase tracking-wider">
                    {rule.badge}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#D71920] shrink-0" />
                </div>

                <h3 className="font-display font-bold text-base text-[#061A36] leading-snug">
                  {rule.title}
                </h3>

                <ul className="mt-4 pt-3 border-t border-slate-100 space-y-2 flex-1">
                  {rule.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs text-slate-700 leading-relaxed flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D71920] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AppleReveal>

        {/* Highlight Banner: Oral Health <-> Systemic Health */}
        <AppleReveal delay={0.12} className="mt-8">
          <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#003B73] via-[#0A4D8C] to-[#003B73] text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl shadow-[#003B73]/15">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#ff8589]" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                  Góc nhìn Liên ngành Răng Hàm Mặt – Nội khoa
                </p>
                <h4 className="font-display font-bold text-lg sm:text-xl mt-0.5">
                  Viêm nha chu mạn tính làm tăng nguy cơ bệnh tim mạch & đột quỵ
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-blue-100/85 leading-relaxed">
                  Vi khuẩn từ túi nha chu có thể xâm nhập tuần hoàn, thúc đẩy phản ứng viêm nội mạc
                  mạch máu. Chăm sóc răng miệng tốt chính là bảo vệ trái tim và não bộ.
                </p>
              </div>
            </div>
            <div className="shrink-0 px-5 py-3 rounded-2xl bg-white/10 border border-white/15 text-center">
              <div className="font-display text-2xl font-extrabold text-white">2 – 2 – 2</div>
              <div className="text-[11px] text-blue-100 mt-0.5">
                2 lần/ngày • 2 phút • 2 lần khám/năm
              </div>
            </div>
          </div>
        </AppleReveal>

        {/* Part 2: Community Health Pillars */}
        <AppleReveal delay={0.1} className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D71920] mb-2">
                <Users className="w-4 h-4" />
                Sức khỏe Cộng đồng & Sinh viên GDU
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#061A36]">
                3 Trụ cột Y tế Cộng đồng bền vững
              </h3>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              Kết hợp triết lý đào tạo <strong>Chọn lọc – Ứng dụng – Đại chúng</strong> của Trường
              Đại học Gia Định vào thực tiễn chăm sóc sức khỏe nhân dân.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {COMMUNITY_HEALTH_PILLARS.map((pillar, idx) => {
              const Icons = [Activity, Heart, Users];
              const PillarIcon = Icons[idx % Icons.length];
              return (
                <div
                  key={pillar.id}
                  className="p-6 sm:p-7 rounded-3xl bg-[#F4F7FB] border border-slate-200/80 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-[#003B73] text-white flex items-center justify-center mb-5 shadow-md shadow-[#003B73]/20">
                      <PillarIcon className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#D71920]">
                      {pillar.subtitle}
                    </p>
                    <h4 className="font-display font-bold text-xl text-[#061A36] mt-1">
                      {pillar.title}
                    </h4>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {pillar.actions.map((act) => (
                        <li
                          key={act}
                          className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#003B73] mt-2 shrink-0" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003B73]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D71920]" />
                      {pillar.metrics}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </AppleReveal>
      </div>
    </ScrollChapter>
  );
};
