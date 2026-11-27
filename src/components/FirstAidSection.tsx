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

  useEffect(() => {
    if (selectedId !== 'cpr') setMetronomeOn(false);
  }, [selectedId]);

  const ActiveIcon = ICON_MAP[activeGuide.iconName];

  return (
    <ScrollChapter
      id="so-cuu"
      className="relative py-20 sm:py-28 bg-[#F4F7FB] clinical-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <AppleReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D71920]/10 text-[#D71920] text-xs font-bold uppercase tracking-wider mb-3">
              <HeartPulse className="w-3.5 h-3.5" />
              Trang chủ • Hướng dẫn Sơ cứu Trực quan
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#061A36] leading-[1.12]">
              Sơ cứu qua Hình ảnh.{' '}
              <span className="text-[#003B73]">Nhanh — Chuẩn — Dễ nhớ.</span>
            </h2>
          </div>

          <a
            href="tel:115"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#D71920] hover:bg-[#EF2B32] text-white font-display font-bold text-sm shadow-lg shadow-[#D71920]/25 self-start md:self-auto transition-transform hover:scale-[1.02]"
          >
            <PhoneCall className="w-4 h-4" />
            Gọi Cấp cứu 115
          </a>
        </AppleReveal>

        {/* Visual Thumbnail Strip (6 Scenarios with Images) */}
        <AppleReveal delay={0.08} className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {FIRST_AID_GUIDES.map((guide) => {
            const Icon = ICON_MAP[guide.iconName];
            const isSelected = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                onClick={() => setSelectedId(guide.id)}
                className={`group rounded-2xl overflow-hidden text-left transition-all duration-300 border cursor-pointer flex flex-col ${
                  isSelected
                    ? 'bg-[#003B73] text-white border-[#003B73] shadow-xl shadow-[#003B73]/25 scale-[1.02]'
                    : 'bg-white text-slate-800 border-slate-200/80 hover:border-[#003B73]/40 hover:shadow-md'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute top-2 left-2 w-7 h-7 rounded-lg flex items-center justify-center shadow-sm ${
                      isSelected ? 'bg-[#D71920] text-white' : 'bg-white/90 text-[#003B73]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-display font-bold text-xs sm:text-[13px] leading-snug line-clamp-2">
                    {guide.title}
                  </h3>
                  <span
                    className={`mt-1 block text-[10px] font-semibold ${
                      isSelected ? 'text-blue-200' : 'text-[#D71920]'
                    }`}
                  >
                    {guide.goldenTime}
                  </span>
                </div>
              </button>
            );
          })}
        </AppleReveal>

        {/* Large Visual-First Protocol Showcase */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGuide.id}
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl border border-slate-200/85 shadow-[0_20px_60px_rgba(0,59,115,0.08)] overflow-hidden grid lg:grid-cols-12"
            >
              {/* Left: Big Visual Illustration Column */}
              <div className="lg:col-span-5 relative bg-[#061A36] flex flex-col justify-between">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden bg-white">
                  <img
                    src={activeGuide.image}
                    alt={activeGuide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#061A36]/85 backdrop-blur-md text-white text-xs font-bold">
                    <Clock className="w-3.5 h-3.5 text-[#ff8589]" />
                    {activeGuide.goldenTime}
                  </div>
                </div>

                {/* Visual Caption Bar */}
                <div className="p-5 bg-gradient-to-r from-[#061A36] to-[#003B73] text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#D71920] flex items-center justify-center shrink-0">
                        <ActiveIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-lg leading-tight">
                          {activeGuide.title}
                        </h3>
                        <p className="text-[11px] text-blue-200">{activeGuide.subtitle}</p>
                      </div>
                    </div>

                    {activeGuide.id === 'cpr' && (
                      <button
                        onClick={() => setMetronomeOn((prev) => !prev)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
                          metronomeOn
                            ? 'bg-[#D71920] text-white shadow-lg'
                            : 'bg-white text-[#003B73] hover:bg-blue-50'
                        }`}
                      >
                        {metronomeOn ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            {beatCount}/30
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            110 BPM
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <p className="mt-3 text-xs text-blue-100/90 leading-relaxed border-t border-white/15 pt-2.5">
                    {activeGuide.imageCaption}
                  </p>

                  {activeGuide.id === 'cpr' && metronomeOn && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 p-2.5 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <motion.div
                          key={beatCount}
                          initial={{ scale: 1.4 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.2 }}
                          className="w-3.5 h-3.5 rounded-full bg-[#EF2B32] shadow-[0_0_12px_#EF2B32]"
                        />
                        <span className="text-xs font-semibold">
                          Ép mạnh — Nhả hoàn toàn • Nhịp{' '}
                          <strong className="text-[#ff8589]">{beatCount}</strong>/30
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-blue-200">110 BPM</span>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Right: Scannable 4-Step Visual Grid + Quick Warnings */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#003B73] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#003B73]" />
                      4 Bước thực hiện nhanh
                    </h4>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#D71920]/10 text-[#D71920]">
                      {activeGuide.urgency}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {activeGuide.steps.map((s, idx) => (
                      <div
                        key={s.step}
                        className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200/75 hover:border-[#003B73]/30 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span className="w-7 h-7 rounded-xl bg-[#003B73] text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                            0{idx + 1}
                          </span>
                          <h5 className="font-display font-bold text-sm text-[#061A36]">
                            {s.step}
                          </h5>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          {s.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compact Don'ts + Key Note */}
                <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-2xl bg-red-50/90 border border-red-200/70">
                    <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#D71920] flex items-center gap-1.5 mb-2">
                      <XCircle className="w-4 h-4" />
                      Tuyệt đối tránh
                    </h5>
                    <ul className="space-y-1.5">
                      {activeGuide.donts.map((dont) => (
                        <li
                          key={dont}
                          className="text-xs text-slate-700 leading-snug flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D71920] mt-1.5 shrink-0" />
                          <span>{dont}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200/70">
                    <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#003B73] flex items-center gap-1.5 mb-2">
                      <AlertTriangle className="w-4 h-4" />
                      Lưu ý vàng
                    </h5>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      {activeGuide.callout}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ScrollChapter>
  );
};
