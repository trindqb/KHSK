import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall, GraduationCap } from 'lucide-react';

interface NavbarProps {
  onOpenChat: () => void;
}

const NAV_LINKS = [
  { href: '#so-cuu', label: 'Sơ cứu' },
  { href: '#tu-van-hoc-tap', label: 'Tư vấn học tập' },
  { href: '#phong-chong-dot-quy', label: 'Phòng chống đột quỵ' },
  { href: '#rang-mieng-cong-dong', label: 'Răng miệng & Cộng đồng' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenChat }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'apple-glass border-b border-slate-200/70 shadow-[0_4px_30px_rgba(0,59,115,0.06)] py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* GDU Emblem Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-3 group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#003B73] to-[#061A36] flex items-center justify-center shadow-md shadow-[#003B73]/25 overflow-hidden">
            <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-[#D71920] opacity-90" />
            <GraduationCap className="w-5 h-5 text-white relative z-10" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span
                className={`font-display font-extrabold text-base tracking-tight transition-colors ${
                  scrolled ? 'text-[#003B73]' : 'text-white'
                }`}
              >
                GDU
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#D71920] text-white">
                KHSK
              </span>
            </div>
            <p
              className={`text-[11px] font-medium transition-colors ${
                scrolled ? 'text-slate-500' : 'text-blue-100/80'
              }`}
            >
              Đại học Gia Định
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                scrolled
                  ? 'text-slate-700 hover:text-[#003B73] hover:bg-[#003B73]/6'
                  : 'text-white/85 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="tel:115"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold tracking-wide transition-all ${
              scrolled
                ? 'bg-[#D71920]/10 text-[#D71920] hover:bg-[#D71920] hover:text-white'
                : 'bg-[#D71920] text-white hover:bg-[#EF2B32] shadow-lg shadow-[#D71920]/30'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Cấp cứu 115
          </a>
          <button
            onClick={onOpenChat}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              scrolled
                ? 'bg-[#003B73] text-white hover:bg-[#061A36] shadow-sm'
                : 'bg-white text-[#003B73] hover:bg-blue-50'
            }`}
          >
            Hỏi cố vấn AI
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Mở menu điều hướng"
          className={`md:hidden p-2 rounded-xl transition-colors ${
            scrolled ? 'text-[#003B73] hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden apple-glass border-b border-slate-200"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-[#003B73]/8 hover:text-[#003B73]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 flex items-center gap-2">
                <a
                  href="tel:115"
                  className="flex-1 text-center py-2.5 rounded-xl bg-[#D71920] text-white text-xs font-bold"
                >
                  Gọi cấp cứu 115
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenChat();
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#003B73] text-white text-xs font-bold"
                >
                  Cố vấn học tập AI
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
