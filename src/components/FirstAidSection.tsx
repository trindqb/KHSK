import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartPulse,
  Wind,
  Flame,
  Droplets,
  ThermometerSun,
  Bone,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  Play,
  Square,
  PhoneCall,
} from 'lucide-react';
import { FIRST_AID_GUIDES, type FirstAidGuide } from '../data/healthData';
import { AppleReveal, ScrollChapter } from './AppleMotion';

const ICON_MAP = {
  HeartPulse,
  Wind,
  Flame,
  Droplets,
  ThermometerSun,
  Bone,
};

export const FirstAidSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(FIRST_AID_GUIDES[0].id);
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [beatCount, setBeatCount] = useState(0);

  const activeGuide: FirstAidGuide =
    FIRST_AID_GUIDES.find((g) => g.id === selectedId) || FIRST_AID_GUIDES[0];

  // Visual 110 BPM metronome for CPR practice (545ms per beat)
  useEffect(() => {
    if (!metronomeOn) {
      setBeatCount(0);
      return;
    }
    const interval = setInterval(() => {
      setBeatCount((c) => (c >= 30 ? 1 : c + 1));
    }, 545);
    return () => clearInterval(interval);
  }, [metronomeOn]);

  // Turn off metronome when switching away from CPR
  useEffect(() => {
    if (selectedId !== 'cpr') setMetronomeOn(false);
  }, [selectedId]);

  const ActiveIcon = ICON_MAP[activeGuide.iconName];

  return (
    <ScrollChapter
      id="so-cuu"
      className="relative py-24 sm:py-32 bg-[#F4F7FB] clinical-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AppleReveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D71920]/10 text-[#D71920] text-xs font-bold uppercase tracking-wider mb-4">
            <HeartPulse className="w-3.5 h-3.5" />
            Trang chủ • Cẩm nang Sơ cứu Ban đầu
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#061A36] leading-[1.12]">
            Biện pháp Sơ cứu Khẩn cấp.
            <br />
            <span className="text-[#003B73]">Chuẩn xác trong từng giây vàng.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Mỗi sinh viên Khoa học Sức khỏe GDU là một điểm tựa an toàn cho cộng đồng. Chọn tình
            huống bên dưới để xem quy trình xử trí chuẩn y khoa và những sai lầm cần tuyệt đối tránh.
          </p>
        </AppleReveal>

        {/* Main Interactive Split Layout */}
        <div className="mt-12 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Scenario Selector */}
          <AppleReveal delay={0.1} className="lg:col-span-4 space-y-2.5">
            {FIRST_AID_GUIDES.map((guide) => {
              const Icon = ICON_MAP[guide.iconName];
              const isSelected = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  onClick={() => setSelectedId(guide.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#003B73] text-white border-[#003B73] shadow-xl shadow-[#003B73]/20 scale-[1.01]'
                      : 'bg-white text-slate-800 border-slate-200/80 hover:border-[#003B73]/30 hover:shadow-md'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#D71920] text-white'
                        : 'bg-[#003B73]/8 text-[#003B73]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-sm sm:text-base truncate">
                        {guide.title}
                      </h3>
                    </div>
                    <p
                      className={`text-xs mt-0.5 line-clamp-1 ${
                        isSelected ? 'text-blue-100/85' : 'text-slate-500'
                      }`}
                    >
                      {guide.subtitle}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-white/15 text-white'
                            : guide.urgency === 'Khẩn cấp tối đa'
                            ? 'bg-[#D71920]/10 text-[#D71920]'
                            : 'bg-[#003B73]/10 text-[#003B73]'
                        }`}
                      >
                        {guide.urgency}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          isSelected ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        • {guide.goldenTime}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Emergency Quick Bar */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#D71920] to-[#B01218] text-white shadow-lg shadow-[#D71920]/20">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-red-100">
                    Đường dây nóng Việt Nam
                  </p>
                  <p className="font-display font-extrabold text-lg">
                    Cấp cứu Y tế: 115
                  </p>
                </div>
                <a
                  href="tel:115"
                  className="w-11 h-11 rounded-full bg-white text-[#D71920] flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                  aria-label="Gọi cấp cứu 115"
                >
                  <PhoneCall className="w-5 h-5" />
                </a>
              </div>
            </div>
          </AppleReveal>

          {/* Right Detailed Protocol Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGuide.id}
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.99 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_20px_60px_rgba(0,59,115,0.08)] overflow-hidden"
              >
                {/* Header Banner */}
                <div className="p-6 sm:p-8 bg-gradient-to-br from-[#061A36] to-[#003B73] text-white relative overflow-hidden">
                  <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#D71920]/25 blur-3xl pointer-events-none" />
                  <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-white/12 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                        <ActiveIcon className="w-7 h-7 text-[#ff8589]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-blue-200">
                          <Clock className="w-3.5 h-3.5 text-[#ff8589]" />
                          Thời gian vàng: {activeGuide.goldenTime}
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                          {activeGuide.title}
                        </h3>
                      </div>
                    </div>

                    {/* Interactive CPR Metronome Button */}
                    {activeGuide.id === 'cpr' && (
                      <button
                        onClick={() => setMetronomeOn((prev) => !prev)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          metronomeOn
                            ? 'bg-[#D71920] text-white shadow-lg shadow-[#D71920]/40'
                            : 'bg-white text-[#003B73] hover:bg-blue-50'
                        }`}
                      >
                        {metronomeOn ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" />
                            Dừng nhịp ({beatCount}/30)
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Tập nhịp ép tim 110 BPM
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <p className="relative z-10 mt-4 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl">
                    {activeGuide.summary}
                  </p>

                  {/* Live Visual Metronome Bar */}
                  {activeGuide.id === 'cpr' && metronomeOn && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="relative z-10 mt-5 p-3.5 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          key={beatCount}
                          initial={{ scale: 1.35 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.25 }}
                          className="w-4 h-4 rounded-full bg-[#EF2B32] shadow-[0_0_16px_#EF2B32]"
                        />
                        <span className="text-xs sm:text-sm font-semibold">
                          Ép mạnh — Nhả hoàn toàn • Nhịp thứ{' '}
                          <strong className="text-[#ff8589]">{beatCount}</strong> / 30
                        </span>
                      </div>
                      <span className="text-xs text-blue-200 font-mono">110 BPM</span>
                    </motion.div>
                  )}
                </div>

                {/* 4-Step Protocol */}
                <div className="p-6 sm:p-8">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#003B73] mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#003B73]" />
                    Quy trình 4 bước thực hiện chuẩn
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {activeGuide.steps.map((s, idx) => (
                      <div
                        key={s.step}
                        className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200/70 hover:border-[#003B73]/25 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <span className="w-7 h-7 rounded-full bg-[#003B73] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                            0{idx + 1}
                          </span>
                          <h5 className="font-display font-bold text-sm text-[#061A36]">
                            {s.step}
                          </h5>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {s.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Callout + Don'ts */}
                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-red-50/90 border border-red-200/70">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-[#D71920] flex items-center gap-1.5 mb-2.5">
                        <XCircle className="w-4 h-4" />
                        Tuyệt đối tránh
                      </h5>
                      <ul className="space-y-2">
                        {activeGuide.donts.map((dont) => (
                          <li
                            key={dont}
                            className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D71920] mt-2 shrink-0" />
                            <span>{dont}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200/70 flex flex-col justify-between">
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-wider text-[#003B73] flex items-center gap-1.5 mb-2">
                          <AlertTriangle className="w-4 h-4" />
                          Ghi nhớ lâm sàng
                        </h5>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                          {activeGuide.callout}
                        </p>
                      </div>
                      <p className="mt-3 text-[11px] text-slate-500">
                        * Nội dung mang tính giáo dục sơ cứu ban đầu cho sinh viên GDU. Luôn gọi 115
                        trong tình huống đe dọa tính mạng.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ScrollChapter>
  );
};
