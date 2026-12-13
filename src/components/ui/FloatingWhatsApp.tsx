import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { lang } = useLanguage();
  const [showBubble, setShowBubble] = useState<boolean>(true);

  const whatsappNumber = '6285693672730';
  const bubbleText =
    lang === 'ID'
      ? 'Halo kamu udah kunjungi web, yuk konsultasi!'
      : "Hi! You've visited the web, let's consult!";

  const prefilledMessage =
    lang === 'ID'
      ? 'Halo Muhammad Syaifulloh, saya sudah mengunjungi website portofolio Anda dan ingin berkonsultasi mengenai pembuatan website/aplikasi.'
      : 'Hello Muhammad Syaifulloh, I visited your portfolio website and would like to consult about a web/app project.';

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(prefilledMessage)}`;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-end gap-3">
      {showBubble && (
        <div className="relative max-w-[230px] sm:max-w-[260px] bg-[#1E1E1E] text-[#FDFBF7] px-3.5 py-2.5 rounded-2xl rounded-br-sm border border-[#3E3A36] shadow-xl text-xs font-sans leading-snug animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            type="button"
            onClick={() => setShowBubble(false)}
            className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-[#2C2825] hover:bg-[#C25E3E] text-[#FDFBF7] border border-[#3E3A36] flex items-center justify-center transition-colors cursor-pointer"
            aria-label={lang === 'ID' ? 'Tutup pesan' : 'Close message'}
          >
            <X className="w-3 h-3" />
          </button>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="block hover:text-[#25D366] transition-colors">
            {bubbleText}
          </a>
        </div>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={lang === 'ID' ? 'Konsultasi via WhatsApp' : 'Consult via WhatsApp'}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_8px_25px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none" />
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
