import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope } from 'lucide-react';

export const NOTEBOOK_LM_URL =
  'https://notebook.google.com/notebook/463ee099-c222-4582-9cfa-9bf47b236a5c';

export function openNotebookLMChat() {
  const width = 420;
  const height = 650;
  const left = window.screen.width - width - 30;
  const top = window.screen.height - height - 80;

  window.open(
    NOTEBOOK_LM_URL,
    'NotebookLMChat',
    `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
  );
}

export const ChatBubble: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end">
      {/* Floating Bubble Trigger Button -> Opens NotebookLM Popup */}
      <motion.button
        id="nlm-bubble-btn"
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={openNotebookLMChat}
        aria-label="Mở Bác sĩ 24/7 (NotebookLM)"
        className="relative group flex items-center gap-2.5 pl-4 pr-4 py-3.5 rounded-full bg-gradient-to-r from-[#003B73] to-[#061A36] text-white shadow-[0_14px_35px_rgba(0,59,115,0.4)] border border-white/15 cursor-pointer"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF2B32] opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#D71920] border-2 border-white" />
        </span>

        <Stethoscope className="w-5 h-5 text-[#ff8589]" />
        <span className="hidden sm:inline font-display font-bold text-xs tracking-wide">
          Bác sĩ 24/7
        </span>
      </motion.button>
    </div>
  );
};
