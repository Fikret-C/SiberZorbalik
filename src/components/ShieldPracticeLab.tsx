import React, { useState } from 'react';
import {
  Camera,
  Ban,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Send,
  MoreVertical,
  RotateCcw
} from 'lucide-react';

interface ShieldPracticeLabProps {
  completed: boolean;
  onComplete: () => void;
}

const TRUSTED_ADULTS = [
  'Anne veya Baba',
  'Okul Rehber Öğretmeni (PDR)',
  'Sınıf veya Bilişim Öğretmeni'
];

export const ShieldPracticeLab: React.FC<ShieldPracticeLabProps> = ({
  completed,
  onComplete
}) => {
  const [step1Done, setStep1Done] = useState(completed);
  const [step2Done, setStep2Done] = useState(completed);
  const [step3Done, setStep3Done] = useState(completed);
  const [step4Done, setStep4Done] = useState(completed);

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedAdult, setSelectedAdult] = useState(TRUSTED_ADULTS[1]);
  const [replyAttempt, setReplyAttempt] = useState('');
  const [warningMsg, setWarningMsg] = useState<string | null>(null);

  const handleTryReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyAttempt.trim()) return;
    setWarningMsg(
      'Dikkat! Zorba kişiye öfkeyle yanıt vermek tartışmayı büyütür ve eline koz verir. Bunun yerine Adım 1 ile yanıt vermeden dur!'
    );
    setReplyAttempt('');
  };

  const handleStep1 = () => {
    setWarningMsg(null);
    setStep1Done(true);
  };

  const handleStep2 = () => {
    if (!step1Done) {
      setWarningMsg('Önce Adım 1’i uygula: Yanıt yazmadan sakin kal.');
      return;
    }
    setWarningMsg(null);
    setStep2Done(true);
  };

  const handleStep3 = () => {
    if (!step2Done) {
      setWarningMsg('Engellemeden önce kanıt kaybolmasın diye Adım 2’de ekran görüntüsü al!');
      return;
    }
    setWarningMsg(null);
    setMenuOpen(false);
    setStep3Done(true);
  };

  const handleStep4 = () => {
    if (!step3Done) {
      setWarningMsg('Önce Adım 3’te hesabı engelle ve bildir.');
      return;
    }
    setWarningMsg(null);
    setStep4Done(true);
    onComplete();
  };

  const handleReset = () => {
    setStep1Done(false);
    setStep2Done(false);
    setStep3Done(false);
    setStep4Done(false);
    setMenuOpen(false);
    setWarningMsg(null);
  };

  const allDone = step1Done && step2Done && step3Done && step4Done;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="text-xs font-medium text-teal-700 mb-1">
            Uygulamalı Müdahale Laboratuvarı
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            4 Adımda Dijital Kalkan Pratiği
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Sağdaki veya soldaki simüle telefon ekranında sana tehdit içerikli bir mesaj geldi. Kuralları sadece okumak yerine sırayla telefon üzerinde uygula!
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Pratiği Sıfırla
        </button>
      </div>

      {warningMsg && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 text-sm text-amber-950">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <span>{warningMsg}</span>
        </div>
      )}

      {allDone && (
        <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-bold text-emerald-950">
              Tebrikler! 4 Adımda Kalkan Pratiğini Tamamladın
            </h2>
            <p className="text-sm text-emerald-900 mt-1">
              Artık gerçek bir siber zorbalık mesajıyla karşılaştığında sırasıyla hangi butonları ve adımları kullanacağını biliyorsun.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Simulated Phone Screen */}
        <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-4 border-4 border-slate-800 shadow-lg">
          <div className="bg-white rounded-2xl overflow-hidden flex flex-col min-h-[470px]">
            {/* App Header */}
            <div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between relative">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-800 font-bold text-xs flex items-center justify-center">
                  GÖ
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">@GolgeOyuncu_6B</div>
                  <div className="text-[11px] text-slate-500">
                    {step3Done ? 'Engellendi ve Bildirildi' : 'Çevrimiçi'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleStep2}
                  title="Ekran Görüntüsü Al"
                  className={`p-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    step2Done
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-teal-50 hover:border-teal-400'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{step2Done ? 'Kaydedildi' : 'Ekran Görüntüsü'}</span>
                </button>

                <button
                  type="button"
                  aria-label="Hesap seçenekleri"
                  onClick={() => setMenuOpen((o) => !o)}
                  className="p-2 rounded-lg text-slate-600 hover:bg-slate-200 cursor-pointer"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              {menuOpen && (
                <div className="absolute right-3 top-12 z-10 w-52 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5">
                  <button
                    type="button"
                    onClick={handleStep3}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-lg flex items-center gap-2 cursor-pointer"
                  >
                    <Ban className="w-4 h-4" />
                    Kullanıcıyı Engelle ve Bildir
                  </button>
                </div>
              )}
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 space-y-3 bg-slate-50">
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-slate-900">
                <div className="font-semibold text-red-900 mb-1">@GolgeOyuncu_6B · 20:14</div>
                “Yarın okula geldiğinde herkes bu fotoğrafı görecek, hemen benim dediğimi yap!”
              </div>

              {step1Done && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950">
                  <strong>Adım 1 Tamamlandı:</strong> Öfkeyle yanıt vermeyip durdun.
                </div>
              )}

              {step2Done && (
                <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-700">
                  <strong>Kanıt Kasası:</strong> Ekran görüntüsü tarih ve kullanıcı adıyla kaydedildi.
                </div>
              )}

              {step3Done && (
                <div className="bg-slate-100 border border-slate-200 rounded-xl p-3 text-xs text-slate-700 text-center">
                  @GolgeOyuncu_6B engellendi ve moderasyona bildirildi. Artık sana mesaj gönderemez.
                </div>
              )}
            </div>

            {/* Tempting Reply Input */}
            <form
              onSubmit={handleTryReply}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                disabled={step3Done}
                value={replyAttempt}
                onChange={(e) => setReplyAttempt(e.target.value)}
                placeholder={step3Done ? 'Hesap engellendi' : 'Öfkeyle cevap yazmayı dene...'}
                className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
              />
              <button
                type="submit"
                disabled={step3Done}
                aria-label="Yanıt gönder"
                className="p-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Right: 4-Step Guided Action Checklist */}
        <div className="lg:col-span-7 space-y-4">
          <div
            className={`p-5 rounded-xl border transition-colors ${
              step1Done ? 'bg-emerald-50/60 border-emerald-200' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-slate-500 mb-1">Adım 01 · Dur</div>
                <h3 className="text-base font-bold text-slate-900">
                  Sakin Kal ve Karşılık Verme
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Kötü mesajlara cevap verdiğinde kavga büyür. Önce nefes al ve mesaj yazmadan dur.
                </p>
              </div>
              {step1Done ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  Uygulandı
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleStep1}
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Yanıt Vermeden Dur
                </button>
              )}
            </div>
          </div>

          <div
            className={`p-5 rounded-xl border transition-colors ${
              step2Done ? 'bg-emerald-50/60 border-emerald-200' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-slate-500 mb-1">Adım 02 · Kanıt Al</div>
                <h3 className="text-base font-bold text-slate-900">
                  Ekran Görüntüsü Alarak Kanıtı Sakla
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Zorba mesajları silebilir veya hesabını kapatabilir. Soldaki telefonun üstündeki <strong>Ekran Görüntüsü</strong> butonuna bas.
                </p>
              </div>
              {step2Done ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  Kaydedildi
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleStep2}
                  className="px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ekran Görüntüsü Al
                </button>
              )}
            </div>
          </div>

          <div
            className={`p-5 rounded-xl border transition-colors ${
              step3Done ? 'bg-emerald-50/60 border-emerald-200' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-slate-500 mb-1">Adım 03 · Kapat</div>
                <h3 className="text-base font-bold text-slate-900">
                  Hesabı Engelle ve Platforma Bildir
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Telefon ekranının sağ üstündeki üç nokta menüsünden (⋮) kullanıcıyı engelle ve şikayet et.
                </p>
              </div>
              {step3Done ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  Engellendi
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleStep3}
                  className="px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Engelle ve Bildir
                </button>
              )}
            </div>
          </div>

          <div
            className={`p-5 rounded-xl border transition-colors ${
              step4Done ? 'bg-emerald-50/60 border-emerald-200' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-slate-500 mb-1">Adım 04 · Paylaş</div>
                  <h3 className="text-base font-bold text-slate-900">
                    Güvendiğin Bir Yetişkinden Destek İste
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Tek başına taşımak zorunda değilsin. Kiminle paylaşacağını seç ve kanıtı göster.
                  </p>
                </div>
                {step4Done && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    Paylaşıldı
                  </span>
                )}
              </div>

              {!step4Done && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <select
                    aria-label="Güvenilen yetişkin seçimi"
                    value={selectedAdult}
                    onChange={(e) => setSelectedAdult(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    {TRUSTED_ADULTS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={handleStep4}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4" />
                    Destek İste
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
