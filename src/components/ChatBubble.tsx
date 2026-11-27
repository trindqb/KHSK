import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Stethoscope,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  actionLink?: { label: string; href: string };
}

interface ChatBubbleProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

const QUICK_PROMPTS = [
  'Cách học tốt Giải phẫu & Răng Hàm Mặt?',
  'Mẹo thi OSCE ngành Điều dưỡng?',
  'Quy trình ép tim CPR 30:2 chuẩn?',
  'Dấu hiệu đột quỵ B.E.F.A.S.T?',
  'Cách chải răng Bass 45° đúng chuẩn?',
];

function generateDoctorReply(input: string): {
  text: string;
  actionLink?: { label: string; href: string };
} {
  const q = input.toLowerCase();

  if (q.includes('răng hàm mặt') || q.includes('giải phẫu') || q.includes('rhm') || q.includes('nội nha')) {
    return {
      text: 'Với sinh viên Răng Hàm Mặt GDU, bí quyết học chắc Giải phẫu & Chữa răng là:\n• Dùng app 3D (Complete Anatomy) kết hợp tự vẽ mặt nhai, số múi & chân răng.\n• Ôn hệ thống đánh số răng FDI bằng Anki 15 phút/ngày (Spaced Repetition).\n• Khi thực hành Phantom Lab, giữ tư thế ergonomic và chụp ảnh mẫu mài cùi để tự chấm trước khi nộp.',
      actionLink: { label: 'Xem lộ trình Răng Hàm Mặt', href: '#tu-van-hoc-tap' },
    };
  }

  if (q.includes('điều dưỡng') || q.includes('osce') || q.includes('adpie') || q.includes('tiêm')) {
    return {
      text: 'Để đạt điểm cao ngành Điều dưỡng & thi chạy trạm OSCE tại GDU:\n• Luôn nhớ nguyên tắc 5 Đúng dùng thuốc và rửa tay 6 bước.\n• Áp dụng khung 5 bước ADPIE (Nhận định – Chẩn đoán ĐD – Lập kế hoạch – Thực hiện – Lượng giá) cho mọi ca bệnh.\n• Khi bàn giao ca lâm sàng, trình bày gọn gàng theo chuẩn SBAR.',
      actionLink: { label: 'Mở cẩm nang Điều dưỡng', href: '#tu-van-hoc-tap' },
    };
  }

  if (q.includes('phục hồi') || q.includes('phcn') || q.includes('vật lý trị liệu') || q.includes('rom') || q.includes('mmt')) {
    return {
      text: 'Với Kỹ thuật Phục hồi chức năng GDU:\n• Học mỗi cơ theo bộ 4: Nguyên ủy – Bám tận – Động tác – Thần kinh chi phối, và tự sờ mốc giải phẫu trên cơ thể.\n• Luyện đo ROM bằng Goniometer và thử cơ MMT (bậc 0–5) theo cặp mỗi tuần.\n• Luôn kiểm tra CHỐNG CHỈ ĐỊNH trước khi cài đặt máy điện xung, siêu âm trị liệu.',
      actionLink: { label: 'Xem lộ trình Phục hồi chức năng', href: '#tu-van-hoc-tap' },
    };
  }

  if (q.includes('cpr') || q.includes('ép tim') || q.includes('sơ cứu') || q.includes('heimlich') || q.includes('bỏng') || q.includes('cầm máu')) {
    return {
      text: 'Nguyên tắc vàng sơ cứu CPR chuẩn AHA:\n1. Kiểm tra an toàn & đáp ứng, gọi cấp cứu 115 ngay.\n2. Ép tim giữa ngực (1/2 dưới xương ức), sâu 5–6 cm, tần số 100–120 nhịp/phút.\n3. Tỷ lệ 30 lần ép tim : 2 lần thổi ngạt.\nBạn có thể bật bộ đếm nhịp 110 BPM trực tiếp ở mục Sơ cứu trên trang chủ để luyện tay nhé!',
      actionLink: { label: 'Đi tới Cẩm nang Sơ cứu', href: '#so-cuu' },
    };
  }

  if (q.includes('đột quỵ') || q.includes('befast') || q.includes('be fast') || q.includes('giờ vàng')) {
    return {
      text: 'Nhận diện sớm đột quỵ theo quy tắc B.E.F.A.S.T:\n• B (Balance): Mất thăng bằng, chóng mặt đột ngột\n• E (Eyes): Mờ mắt, nhìn đôi\n• F (Face): Méo miệng, lệch mặt\n• A (Arms): Yếu liệt một bên tay/chân\n• S (Speech): Nói ngọng, khó nói\n• T (Time): Gọi 115 ngay lập tức trong Giờ vàng (3 – 4,5 giờ đầu). Tuyệt đối KHÔNG cạo gió hay chích máu đầu ngón tay!',
      actionLink: { label: 'Xem chiến dịch Phòng chống Đột quỵ', href: '#phong-chong-dot-quy' },
    };
  }

  if (q.includes('răng miệng') || q.includes('chải răng') || q.includes('bass') || q.includes('nha chu') || q.includes('chỉ nha khoa')) {
    return {
      text: 'Chăm sóc răng miệng chuẩn Nha khoa:\n• Chải răng theo phương pháp Bass cải tiến: nghiêng lông bàn chải 45° về phía viền nướu, rung nhẹ và chải đủ 2 phút, 2 lần/ngày.\n• Dùng chỉ nha khoa buổi tối để làm sạch 40% bề mặt kẽ răng.\n• Khám răng & lấy cao răng định kỳ 6 tháng/lần (quy tắc 2–2–2).',
      actionLink: { label: 'Xem mục Răng miệng & Cộng đồng', href: '#rang-mieng-cong-dong' },
    };
  }

  if (q.includes('cộng đồng') || q.includes('dự phòng') || q.includes('stress') || q.includes('ngủ')) {
    return {
      text: 'Để học ngành Khoa học Sức khỏe bền bỉ mà không kiệt sức (burnout):\n• Ngủ đủ 7–8 tiếng để não củng cố trí nhớ dài hạn.\n• Vận động tối thiểu 150 phút/tuần và tham gia các CLB y tế cộng đồng, nha học đường của GDU để vừa rèn tay nghề vừa kết nối bạn bè.',
      actionLink: { label: 'Khám phá Sức khỏe Cộng đồng', href: '#rang-mieng-cong-dong' },
    };
  }

  return {
    text: 'Chào bạn sinh viên GDU! Bác sĩ 24/7 luôn sẵn sàng đồng hành cùng bạn. Bạn có thể hỏi ngay về:\n• Cách học tốt Răng Hàm Mặt, Điều dưỡng, Phục hồi chức năng\n• Mẹo thi thực hành OSCE & Active Recall\n• Sơ cứu khẩn cấp (CPR, Heimlich, bỏng, cầm máu)\n• Phòng chống đột quỵ B.E.F.A.S.T & chăm sóc răng miệng.',
  };
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: 'Xin chào sinh viên Đại học Gia Định (GDU)! Mình là Bác sĩ 24/7 — sẵn sàng giải đáp về phương pháp học chuyên ngành KHSK, sơ cứu khẩn cấp và chăm sóc sức khỏe.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateDoctorReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: reply.text,
          actionLink: reply.actionLink,
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleJump = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end">
      {/* Expandable Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="mb-3.5 w-[calc(100vw-2.5rem)] sm:w-[390px] h-[520px] max-h-[75vh] rounded-3xl bg-white border border-slate-200/90 shadow-[0_24px_70px_rgba(6,26,54,0.24)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[#061A36] via-[#003B73] to-[#0A4D8C] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#003B73]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-display font-bold text-sm">Bác sĩ 24/7</h4>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200">
                      <Clock className="w-2.5 h-2.5" /> Trực tuyến
                    </span>
                  </div>
                  <p className="text-[11px] text-blue-100/80">
                    Tư vấn học tập KHSK • Sơ cứu • Sức khỏe GDU
                  </p>
                </div>
              </div>

              <button
                onClick={() => onToggle(false)}
                aria-label="Đóng hộp chat Bác sĩ 24/7"
                className="p-1.5 rounded-xl hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F4F7FB]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#003B73] text-white rounded-br-md shadow-sm'
                        : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-md shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.actionLink && (
                    <button
                      onClick={() => handleJump(msg.actionLink!.href)}
                      className="mt-1.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D71920]/10 hover:bg-[#D71920] text-[#D71920] hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      {msg.actionLink.label}
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200/80 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#003B73] animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#003B73] animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D71920] animate-bounce" />
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-[#F4F7FB] hover:bg-[#003B73]/10 text-[#003B73] text-[11px] font-medium border border-slate-200/70 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-slate-200/80 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Hỏi Bác sĩ 24/7 về môn học, sơ cứu, đột quỵ..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F4F7FB] text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#003B73]/30"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Gửi tin nhắn"
                className="w-10 h-10 rounded-xl bg-[#D71920] hover:bg-[#EF2B32] disabled:opacity-40 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => onToggle(!isOpen)}
        aria-label={isOpen ? 'Đóng Bác sĩ 24/7' : 'Mở Bác sĩ 24/7'}
        className="relative group flex items-center gap-2.5 pl-4 pr-4 py-3.5 rounded-full bg-gradient-to-r from-[#003B73] to-[#061A36] text-white shadow-[0_14px_35px_rgba(0,59,115,0.4)] border border-white/15 cursor-pointer"
      >
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF2B32] opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#D71920] border-2 border-white" />
          </span>
        )}

        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <Stethoscope className="w-5 h-5 text-[#ff8589]" />
            <span className="hidden sm:inline font-display font-bold text-xs tracking-wide">
              Bác sĩ 24/7
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
};
