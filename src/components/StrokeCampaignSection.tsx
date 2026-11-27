import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  Clock,
  PhoneCall,
  AlertOctagon,
  ChevronRight,
  HeartHandshake,
} from 'lucide-react';
import { STROKE_POSTERS, BE_FAST_ITEMS } from '../data/healthData';
import { AppleReveal, ScrollChapter } from './AppleMotion';

export const StrokeCampaignSection: React.FC = () => {
  const [activeLetter, setActiveLetter] = useState<string>('B');
  const activeBeFast =
    BE_FAST_ITEMS.find((item) => item.letter === activeLetter) || BE_FAST_ITEMS[0];

  return (
    <ScrollChapter
      id="phong-chong-dot-quy"
      className="relative py-24 sm:py-32 bg-[#061A36] text-white overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 clinical-grid-dark opacity-35 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[560px] h-[560px] rounded-full bg-[#D71920]/20 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[560px] h-[560px] rounded-full bg-[#16599A]/25 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AppleReveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D71920]/20 border border-[#D71920]/40 text-[#ff8589] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldAlert className="w-3.5 h-3.5" />
            Chiến dịch Cổ động • Phòng chống Đột quỵ GDU
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
            Thời gian là Não.
            <br />
            <span className="bg-gradient-to-r from-white via-blue-100 to-[#ff8589] bg-clip-text text-transparent">
              Chung tay phòng chống Đột quỵ.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100/80 leading-relaxed">
            Bộ ấn phẩm truyền thông cổ động dành cho sinh viên Đại học Gia Định nhằm nâng cao nhận
            thức phòng ngừa sớm, nhận diện dấu hiệu B.E.F.A.S.T và hành động kịp thời trong Giờ
            vàng.
          </p>
        </AppleReveal>

        {/* 3 Promotional Campaign Visual Posters */}
        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {STROKE_POSTERS.map((poster, index) => (
            <AppleReveal key={poster.id} delay={index * 0.1}>
              <article className="group h-full rounded-3xl bg-white/[0.06] border border-white/12 overflow-hidden hover:border-white/30 transition-all duration-500 flex flex-col shadow-2xl shadow-black/20">
                {/* Campaign Image with Apple hover zoom & overlay slogan */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0a2346]">
                  <img
                    src={poster.image}
                    alt={poster.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061A36] via-[#061A36]/20 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#061A36]/80 border border-white/15 backdrop-blur-md text-[11px] font-bold text-blue-100">
                    {poster.badge}
                  </div>

                  {/* Bottom Slogan Ribbon */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-[#D71920] text-white text-[10px] font-extrabold tracking-wider uppercase shadow-md">
                      {poster.slogan}
                    </div>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                      {poster.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-blue-100/75 leading-relaxed">
                      {poster.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#ff8589]">
                      {poster.statValue}
                    </span>
                    <span className="text-[11px] text-blue-200/80 text-right leading-tight max-w-[180px]">
                      {poster.statLabel}
                    </span>
                  </div>
                </div>
              </article>
            </AppleReveal>
          ))}
        </div>

        {/* Interactive B.E.F.A.S.T. Recognition Module */}
        <AppleReveal delay={0.15} className="mt-16">
          <div className="p-6 sm:p-10 rounded-3xl bg-white/[0.06] border border-white/12 backdrop-blur-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff8589]">
                  <Clock className="w-4 h-4" />
                  Quy tắc Nhận diện Sớm Chuẩn Quốc tế
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                  Ghi nhớ nhanh dấu hiệu Đột quỵ: B.E.F.A.S.T
                </h3>
              </div>
              <a
                href="tel:115"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D71920] hover:bg-[#EF2B32] text-white text-xs sm:text-sm font-bold shadow-lg shadow-[#D71920]/30 self-start lg:self-auto transition-transform hover:scale-[1.02]"
              >
                <PhoneCall className="w-4 h-4" />
                Nghi đột quỵ? Gọi 115 ngay
              </a>
            </div>

            {/* Letter Selector Pills */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
              {BE_FAST_ITEMS.map((item) => {
                const isActive = item.letter === activeLetter;
                return (
                  <button
                    key={item.letter}
                    onClick={() => setActiveLetter(item.letter)}
                    className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#D71920] border-[#EF2B32] text-white shadow-xl shadow-[#D71920]/30 scale-[1.02]'
                        : 'bg-white/[0.05] border-white/10 text-blue-100 hover:bg-white/[0.12]'
                    }`}
                  >
                    <div className="font-display text-3xl sm:text-4xl font-extrabold leading-none">
                      {item.letter}
                    </div>
                    <div
                      className={`mt-2 text-[11px] font-bold uppercase tracking-wider ${
                        isActive ? 'text-red-100' : 'text-blue-200/75'
                      }`}
                    >
                      {item.english}
                    </div>
                    <div className="text-xs font-semibold mt-0.5 truncate">
                      {item.vietnamese}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Letter Detail */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBeFast.letter}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl bg-[#003B73]/60 border border-white/15 grid md:grid-cols-2 gap-6 items-center"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-10 h-10 rounded-xl bg-[#D71920] text-white font-display font-extrabold text-xl flex items-center justify-center">
                        {activeBeFast.letter}
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                          {activeBeFast.english}
                        </p>
                        <h4 className="font-display font-bold text-xl text-white">
                          {activeBeFast.vietnamese}
                        </h4>
                      </div>
                    </div>
                    <p className="mt-3 text-sm sm:text-base text-blue-50 leading-relaxed">
                      <strong className="text-white">Dấu hiệu nhận biết:</strong>{' '}
                      {activeBeFast.sign}
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-[#061A36]/70 border border-white/10">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff8589] mb-2">
                      <AlertOctagon className="w-4 h-4" />
                      Hành động ngay lập tức
                    </div>
                    <p className="text-sm text-blue-100 leading-relaxed">{activeBeFast.action}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-blue-200/80">
                      <HeartHandshake className="w-4 h-4 text-[#ff8589]" />
                      <span>
                        Nhấn các chữ cái khác để xem đầy đủ 6 bước nhận biết B.E.F.A.S.T
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </AppleReveal>
      </div>
    </ScrollChapter>
  );
};
