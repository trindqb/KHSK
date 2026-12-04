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

  // Apple-style scroll-linked depth
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[94vh] flex items-center overflow-hidden bg-[#061A36] text-white pt-24 pb-16"
    >
      {/* Full-bleed Looping Hero Video Banner */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 pointer-events-none"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-doctor-care.jpg"
          className="w-full h-full object-cover object-center"
        >
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Crisp GDU Navy Cinematic Gradient Overlay for High-Contrast Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A36]/92 via-[#061A36]/72 to-[#003B73]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061A36] via-transparent to-[#061A36]/45" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-3xl">
          {/* Top Tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-md mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#EF2B32] animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-blue-50 tracking-wide">
              Khoa Khoa học Sức khỏe • Trường Đại học Gia Định (GDU)
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]"
          >
            Tận tâm Chăm sóc.
            <br />
            <span className="bg-gradient-to-r from-white via-blue-100 to-[#ff8589] bg-clip-text text-transparent">
              Vững vàng Y đức & Tay nghề.
            </span>
          </motion.h1>

          {/* Concise Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base sm:text-lg text-blue-100/90 max-w-2xl leading-relaxed"
          >
            Cổng tư vấn học tập trực quan dành cho sinh viên{' '}
            <strong className="text-white">Răng Hàm Mặt</strong>,{' '}
            <strong className="text-white">Điều dưỡng</strong> &{' '}
            <strong className="text-white">Phục hồi chức năng</strong> GDU — kèm hình ảnh hướng
            dẫn sơ cứu, phòng chống đột quỵ và chăm sóc sức khỏe cộng đồng.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              onClick={() => scrollTo('#so-cuu')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D71920] hover:bg-[#EF2B32] text-white font-semibold text-sm sm:text-base shadow-xl shadow-[#D71920]/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <HeartPulse className="w-4 h-4" />
              Sơ cứu trực quan
            </button>
            <button
              onClick={() => scrollTo('#tu-van-hoc-tap')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#003B73] hover:bg-blue-50 font-semibold text-sm sm:text-base shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <BookOpenCheck className="w-4 h-4" />
              Lộ trình học KHSK
            </button>
            <button
              onClick={onOpenChat}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-md transition-all cursor-pointer"
            >
              <Stethoscope className="w-4 h-4 text-[#ff8589]" />
              Hỏi Bác sĩ 24/7
            </button>
          </motion.div>
        </div>

        {/* Bottom Visual Quick-Jump Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {[
            {
              href: '#so-cuu',
              icon: HeartPulse,
              tag: '01 • Hình ảnh sơ cứu',
              title: 'Sơ cứu Khẩn cấp',
            },
            {
              href: '#tu-van-hoc-tap',
              icon: Stethoscope,
              tag: '02 • Học thuật GDU',
              title: 'Tư vấn Học tập',
            },
            {
              href: '#phong-chong-dot-quy',
              icon: ShieldAlert,
              tag: '03 • Poster cổ động',
              title: 'Phòng chống Đột quỵ',
            },
            {
              href: '#rang-mieng-cong-dong',
              icon: Sparkles,
              tag: '04 • Nha khoa & Y tế',
              title: 'Răng miệng & Cộng đồng',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="group px-4 py-3.5 rounded-2xl bg-[#061A36]/65 hover:bg-[#061A36]/85 border border-white/15 hover:border-white/30 backdrop-blur-md transition-all duration-300 text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/80 block">
                    {item.tag}
                  </span>
                  <h3 className="font-display font-bold text-sm text-white mt-0.5">
                    {item.title}
                  </h3>
                </div>
                <Icon className="w-5 h-5 text-[#ff8589] shrink-0 group-hover:scale-110 transition-transform" />
              </button>
            );
          })}
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => scrollTo('#so-cuu')}
            className="inline-flex flex-col items-center gap-1 text-blue-100/75 hover:text-white transition-colors cursor-pointer"
            aria-label="Cuộn xuống"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
              Cuộn xuống
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
