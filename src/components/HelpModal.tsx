import React from 'react';
import { X, ShieldAlert, PhoneCall, Camera, MessageSquareHeart } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-teal-700" />
            <h2 id="help-modal-title" className="text-base font-bold text-slate-900">
              Şu An Zorbalığa Uğruyorsan Ne Yapmalısın?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Öncelikle şunu bil: <strong>Bu senin suçun değil.</strong> Kimsenin seni internet üzerinden üzme, tehdit etme veya izinsiz paylaşım yapma hakkı yoktur.
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
              <Camera className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-slate-900 block mb-0.5">1. Mesajları Silme, Ekran Görüntüsü Al</strong>
                Rahatsız edici mesajların, profil adının ve tarihin göründüğü ekran görüntüsünü sakla.
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
              <MessageSquareHeart className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-slate-900 block mb-0.5">2. Hemen Güvendiğin Bir Yetişkine Anlat</strong>
                Anne-babanla, okul rehber öğretmeninle (PDR) veya sınıf öğretmeninle durumu mutlaka paylaş.
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-teal-50 border border-teal-200 rounded-xl">
              <PhoneCall className="w-4 h-4 text-teal-800 shrink-0 mt-0.5" />
              <div className="text-xs text-teal-950 leading-relaxed">
                <strong className="block mb-0.5">3. Resmi Destek Kanalları</strong>
                Ailenle birlikte ücretsiz <strong>ALO 183 Sosyal Destek Hattı</strong>’na ulaşabilir veya tehdit durumlarında <strong>112</strong> / emniyet siber birimleriyle iletişime geçebilirsiniz.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors cursor-pointer"
          >
            Anladım, Atölyeye Dön
          </button>
        </div>
      </div>
    </div>
  );
};
