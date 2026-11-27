import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react';
import { MAJOR_STUDY_GUIDES, type MajorStudyGuide } from '../data/healthData';
import { AppleReveal, ScrollChapter } from './AppleMotion';

const STUDY_TECHNIQUES = [
  {
    name: 'Active Recall',
    tag: 'Chủ động gợi nhớ',
    desc: 'Đóng giáo trình và tự viết/giảng lại cơ chế bệnh sinh bằng lời của mình thay vì đọc thụ động nhiều lần.',
    boost: '+2,5x khả năng nhớ lâu',
  },
  {
    name: 'Spaced Repetition',
    tag: 'Lặp lại ngắt quãng',
    desc: 'Ôn lại Flashcard giải phẫu, dược lý vào ngày 1 – 3 – 7 – 21 bằng Anki để thắng đường cong lãng quên.',
    boost: 'Giảm 60% áp lực ôn sát ngày thi',
  },
  {
    name: 'Case-Based Learning',
    tag: 'Học qua ca lâm sàng',
    desc: 'Gắn mọi kiến thức lý thuyết vào 1 bệnh nhân cụ thể: triệu chứng, cận lâm sàng, chẩn đoán và hướng xử trí.',
    boost: 'Tư duy bác sĩ / điều dưỡng thực thụ',
  },
  {
    name: 'Feynman & Nhóm 3 người',
    tag: 'Giảng lại cho bạn học',
    desc: 'Giải thích một khái niệm khó (như chu chuyển tim, khớp cắn) thật đơn giản — chỗ nào vấp là chỗ cần ôn lại.',
    boost: 'Hiểu tận gốc bản chất',
  },
];

export const StudyGuideSection: React.FC = () => {
  const [activeMajorId, setActiveMajorId] = useState<'rhm' | 'dd' | 'phcn'>('rhm');

  const major: MajorStudyGuide =
    MAJOR_STUDY_GUIDES.find((m) => m.id === activeMajorId) || MAJOR_STUDY_GUIDES[0];

  return (
    <ScrollChapter id="tu-van-hoc-tap" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AppleReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#003B73]/10 text-[#003B73] text-xs font-bold uppercase tracking-wider mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              Tư vấn Học tập • Đại học Gia Định
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#061A36] leading-[1.12]">
              Bí quyết học giỏi các môn
              <br />
              <span className="bg-gradient-to-r from-[#003B73] to-[#D71920] bg-clip-text text-transparent">
                ngành Khoa học Sức khỏe.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Khối lượng kiến thức Y – Nha – Điều dưỡng rất lớn nhưng hoàn toàn có thể chinh phục
              nếu học đúng phương pháp. Chọn chuyên ngành của bạn tại GDU để xem lộ trình chi tiết.
            </p>
          </div>

          {/* Apple-style Segmented Pill Switcher */}
          <div className="inline-flex flex-wrap sm:flex-nowrap p-1.5 rounded-2xl bg-[#F4F7FB] border border-slate-200/80 self-start lg:self-auto shrink-0">
            {MAJOR_STUDY_GUIDES.map((item) => {
              const active = item.id === activeMajorId;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMajorId(item.id)}
                  className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#003B73]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeMajorPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#003B73] shadow-md shadow-[#003B73]/25"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </button>
              );
            })}
          </div>
        </AppleReveal>

        {/* Major Content Card */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={major.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Major Overview Banner */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#F4F7FB] via-white to-blue-50/50 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#D71920]/10 text-[#D71920] mb-3">
                    {major.code}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#061A36]">
                    Ngành {major.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#003B73]">
                    {major.tagline}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {major.description}
                  </p>
                </div>

                {/* Weekly Study Ratio Blueprint */}
                <div className="w-full md:w-[360px] shrink-0 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#003B73] mb-3.5">
                    <Layers className="w-4 h-4" />
                    Phân bổ thời gian học chuẩn
                  </div>
                  <div className="space-y-3">
                    {major.weeklyBlueprint.map((bp) => (
                      <div key={bp.phase}>
                        <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                          <span>{bp.phase}</span>
                          <span className="text-[#D71920]">{bp.ratio}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {bp.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Core Subjects Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                {major.coreSubjects.map((subj, idx) => (
                  <div
                    key={subj.name}
                    className="group p-6 rounded-3xl bg-white border border-slate-200/90 hover:border-[#003B73]/35 hover:shadow-[0_18px_45px_rgba(0,59,115,0.08)] transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-8 h-8 rounded-xl bg-[#003B73]/8 text-[#003B73] font-display font-extrabold text-xs flex items-center justify-center">
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          subj.difficulty === 'Rất cao'
                            ? 'bg-[#D71920]/10 text-[#D71920]'
                            : subj.difficulty === 'Thực hành sâu'
                            ? 'bg-[#003B73]/10 text-[#003B73]'
                            : 'bg-amber-500/12 text-amber-700'
                        }`}
                      >
                        Độ khó: {subj.difficulty}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-lg text-[#061A36] leading-snug">
                      {subj.name}
                    </h4>

                    <div className="mt-3 px-3 py-2 rounded-xl bg-[#F4F7FB] text-xs font-semibold text-[#003B73] flex items-center gap-2">
                      <Target className="w-3.5 h-3.5 shrink-0 text-[#D71920]" />
                      <span>{subj.method}</span>
                    </div>

                    <ul className="mt-4 space-y-2.5 flex-1">
                      {subj.tips.map((tip) => (
                        <li
                          key={tip}
                          className="text-xs sm:text-sm text-slate-600 leading-relaxed flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#003B73] shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* OSCE & Clinical Exam Mastery Box */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#061A36] text-white relative overflow-hidden">
                <div className="absolute right-0 top-0 w-72 h-72 bg-[#D71920]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff8589] mb-2">
                      <ClipboardCheck className="w-4 h-4" />
                      Chinh phục Thực hành & OSCE
                    </div>
                    <h4 className="font-display text-2xl font-extrabold">
                      Điểm tối đa trạm thực hành {major.name}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-blue-100/80">
                      Những nguyên tắc vàng giúp sinh viên GDU tự tin, không mất điểm oan trong các
                      kỳ thi chạy trạm tiền lâm sàng và lâm sàng.
                    </p>
                  </div>
                  <div className="md:col-span-8 grid sm:grid-cols-3 gap-3.5">
                    {major.osceTips.map((tip, i) => (
                      <div
                        key={tip}
                        className="p-4 rounded-2xl bg-white/[0.08] border border-white/12 backdrop-blur-sm"
                      >
                        <span className="text-[11px] font-bold text-[#ff8589]">
                          CHECKLIST #{i + 1}
                        </span>
                        <p className="mt-1.5 text-xs sm:text-sm text-blue-50 leading-relaxed">
                          {tip}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4 Universal Evidence-Based Study Techniques */}
        <AppleReveal delay={0.12} className="mt-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#003B73] mb-5">
            <Brain className="w-4 h-4 text-[#D71920]" />
            4 Phương pháp học khoa học được chứng minh hiệu quả nhất cho sinh viên Y – Sức khỏe
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STUDY_TECHNIQUES.map((tech) => (
              <div
                key={tech.name}
                className="p-5 rounded-2xl bg-[#F4F7FB] border border-slate-200/70 hover:bg-white hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-[#003B73]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D71920] bg-[#D71920]/8 px-2 py-0.5 rounded-full">
                    {tech.tag}
                  </span>
                </div>
                <h5 className="font-display font-bold text-base text-[#061A36]">
                  {tech.name}
                </h5>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{tech.desc}</p>
                <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center gap-1.5 text-[11px] font-bold text-[#003B73]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D71920]" />
                  {tech.boost}
                </div>
              </div>
            ))}
          </div>
        </AppleReveal>
      </div>
    </ScrollChapter>
  );
};
