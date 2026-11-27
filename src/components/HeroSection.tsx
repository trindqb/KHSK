import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  HeartPulse,
  BookOpenCheck,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenChat: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenChat }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Apple-style scroll-linked depth: gentle scale down, fade, and parallax rise
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[96vh] flex items-center justify-center overflow-hidden bg-[#061A36] text-white pt-24 pb-16"
    >
      {/* Ambient GDU Navy & Crimson Backdrop */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#061A36] via-[#003B73] to-[#082144]" />
        <div className="absolute inset-0 clinical-grid-dark opacity-45" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[#16599A]/35 blur-[130px]" />
        <div className="absolute bottom-[-140px] right-[-100px] w-[520px] h-[520px] rounded-full bg-[#D71920]/25 blur-[140px]" />
        <div className="absolute top-1/3 -left-24 w-[380px] h-[380px] rounded-full bg-[#D71920]/15 blur-[110px]" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#EF2B32] animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-blue-100 tracking-wide">
            Khoa Khoa học Sức khỏe • Trường Đại học Gia Định (GDU)
          </span>
        </motion.div>

        {/* Main Apple-inspired Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] max-w-5xl mx-auto"
        >
          Học chuẩn Y khoa.{' '}
          <span className="bg-gradient-to-r from-white via-blue-100 to-[#ff8589] bg-clip-text text-transparent">
            Vững vàng Sơ cứu.
          </span>
          <br />
          Vì Sức khỏe Cộng đồng.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-base sm:text-xl text-blue-100/85 max-w-3xl mx-auto leading-relaxed font-normal"
        >
          Cổng tư vấn học tập chuyên sâu dành cho sinh viên{' '}
          <strong className="text-white font-semibold">Răng Hàm Mặt</strong>,{' '}
          <strong className="text-white font-semibold">Điều dưỡng</strong> &{' '}
          <strong className="text-white font-semibold">Phục hồi chức năng</strong> GDU — tích hợp
          cẩm nang sơ cứu khẩn cấp, chiến dịch phòng chống đột quỵ và chăm sóc răng miệng cộng đồng.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            onClick={() => scrollTo('#so-cuu')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D71920] hover:bg-[#EF2B32] text-white font-semibold text-sm sm:text-base shadow-xl shadow-[#D71920]/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <HeartPulse className="w-4 h-4" />
            Xem biện pháp Sơ cứu ngay
          </button>
          <button
            onClick={() => scrollTo('#tu-van-hoc-tap')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#003B73] hover:bg-blue-50 font-semibold text-sm sm:text-base shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <BookOpenCheck className="w-4 h-4" />
            Lộ trình học tốt ngành KHSK
          </button>
          <button
            onClick={onOpenChat}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white font-medium text-sm sm:text-base backdrop-blur-md transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#ff8589]" />
            Tư vấn cùng AI
          </button>
        </motion.div>

        {/* Quick Feature Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto text-left"
        >
          {[
            {
              href: '#so-cuu',
              icon: HeartPulse,
              tag: '01 • Trang chủ',
              title: 'Sơ cứu Khẩn cấp',
              desc: 'CPR 30:2, Heimlich, bỏng, cầm máu & nhịp thực hành',
            },
            {
              href: '#tu-van-hoc-tap',
              icon: Stethoscope,
              tag: '02 • Học thuật GDU',
              title: 'Tư vấn Học tập',
              desc: 'Răng Hàm Mặt, Điều dưỡng & Phục hồi chức năng',
            },
            {
              href: '#phong-chong-dot-quy',
              icon: ShieldAlert,
              tag: '03 • Chiến dịch',
              title: 'Phòng chống Đột quỵ',
              desc: 'Ấn phẩm cổ động, giờ vàng 4.5h & quy tắc B.E.F.A.S.T',
            },
            {
              href: '#rang-mieng-cong-dong',
              icon: Sparkles,
              tag: '04 • Cộng đồng',
              title: 'Răng miệng & Y tế',
              desc: 'Chải răng Bass 45°, dự phòng 3 cấp & sức khỏe SV',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="group p-4 sm:p-5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/12 hover:border-white/25 backdrop-blur-md transition-all duration-300 text-left cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-200/80">
                    {item.tag}
                  </span>
                  <Icon className="w-4 h-4 text-[#ff8589] group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-blue-100/70 leading-relaxed">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={() => scrollTo('#so-cuu')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-12 inline-flex flex-col items-center gap-1.5 text-blue-200/70 hover:text-white transition-colors cursor-pointer"
          aria-label="Cuộn xuống"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
            Cuộn để khám phá
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  );
};
