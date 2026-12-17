import React, { useState } from 'react';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COPY,
  DEALER_INFO,
  Lang,
  PURIFIER_MODELS,
  PurifierModel,
} from './data/aquabestData';
import { WaterPurifier3D } from './components/WaterPurifier3D';
import { TdsAndFinanceCalculator } from './components/TdsAndFinanceCalculator';
import { ShowroomAndPromoSection } from './components/ShowroomAndPromoSection';
import { WhatsAppBookingModal } from './components/WhatsAppBookingModal';

export default function App() {
  const [lang, setLang] = useState<Lang>('te');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('borewell');
  const [selectedModelId, setSelectedModelId] = useState<string>('optim');
  const [modalModel, setModalModel] = useState<PurifierModel | null>(null);

  const t = COPY[lang];

  const handleCheckEmi = (modelId: string) => {
    setSelectedModelId(modelId);
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    lang === 'te'
      ? 'నమస్కారం B. Rambabu గారు, నేను Dr. Aquabest వాటర్ ప్యూరిఫైయర్ డెమో మరియు ఫైనాన్స్ వివరాల కోసం సంప్రదిస్తున్నాను (నెల్లూరు).'
      : 'Hello B. Rambabu Garu, I would like to book a free Dr. Aquabest water TDS test & purifier demo in Nellore.'
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-xl font-bold tracking-tight text-slate-900 font-display whitespace-nowrap shrink-0"
          >
            {DEALER_INFO.brand}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#tech"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.tech}
            </a>
            <a
              href="#models"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.models}
            </a>
            <a
              href="#calculator"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.calculator}
            </a>
            <a
              href="#showroom"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.showroom}
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.nav.cta}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="pt-10 pb-14 lg:pt-14 lg:pb-18">
          <div className="max-w-6xl mx-auto px-6">
            {/* Segmented Language Switcher inside Hero toolbar (outside header) */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <p className="text-xs font-medium text-slate-500">{t.hero.kicker}</p>
              <div
                className="inline-flex items-center p-1 bg-slate-200/75 rounded-lg"
                role="group"
                aria-label="Language switch"
              >
                <button
                  type="button"
                  onClick={() => setLang('te')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'te'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  తెలుగు
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h1 className="text-[clamp(2.15rem,4vw,3.35rem)] font-semibold leading-[1.15] tracking-tight text-slate-900 text-balance">
                  {t.hero.headline}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.hero.primaryCta}</span>
                  </a>
                  <a
                    href="#tech"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.secondaryCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">
                    {DEALER_INFO.dealerName} ({lang === 'te' ? DEALER_INFO.dealerRoleTe : DEALER_INFO.dealerRole})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'te' ? DEALER_INFO.addressTe : DEALER_INFO.addressEn}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`tel:${DEALER_INFO.phoneDisplay}`}
                    className="inline-flex items-center gap-1 font-mono-nums font-semibold text-slate-900 hover:text-[#0284C7]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{DEALER_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src="/src/assets/images/hero_purifier_kitchen_1797505884288.jpg"
                    alt="Dr. Aquabest RO water purifier installed in a modern kitchen dispensing clear water"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover lg:h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-6 text-white">
                    <p className="text-xs font-medium text-sky-300">
                      {DEALER_INFO.certification} · Auto TDS + Zinc + Copper + Alkaline
                    </p>
                    <p className="text-base font-semibold mt-0.5">
                      {lang === 'te'
                        ? 'గాంధీ బొమ్మ, స్వతంత్ర పార్క్ దగ్గర, నెల్లూరు - 524001'
                        : 'Gandhi Bomma, Near Swatantra Park, Nellore - 524001'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Capability Strip below Hero Split */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
              {t.hero.trustStrip.map((item, idx) => (
                <div key={item.title} className="space-y-1.5">
                  <p className="text-xs font-mono-nums text-[#0284C7] font-semibold">
                    0{idx + 1}.
                  </p>
                  <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Interactive 3D Water & Purifier Stage */}
        <section id="tech" className="py-16 bg-slate-950 text-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold tracking-wide text-sky-400">
                {t.stage3d.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                {t.stage3d.title}
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                {t.stage3d.subtitle}
              </p>
            </div>

            <WaterPurifier3D
              lang={lang}
              selectedPresetId={selectedPresetId}
              onPresetChange={setSelectedPresetId}
            />
          </div>
        </section>

        {/* Section 3: Authorized Nellore Product Catalog */}
        <section id="models" className="py-20 bg-[#F8FAFC]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#0284C7]">
                {t.catalog.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                {t.catalog.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.catalog.subtitle}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {PURIFIER_MODELS.map((model) => (
                <article
                  key={model.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                      <img
                        src={model.image}
                        alt={model.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        {model.featured && (
                          <>
                            <span className="font-semibold text-[#0284C7]">
                              {t.catalog.featuredLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span>{lang === 'te' ? model.seriesTe : model.series}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-semibold text-slate-900">
                        {lang === 'te' ? model.nameTe : model.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {lang === 'te' ? model.stagesTe : model.stages} · {model.capacity}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm text-slate-600">
                        {(lang === 'te' ? model.highlightsTe : model.highlights).map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-5 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-semibold font-mono-nums text-slate-900">
                          ₹{model.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-mono-nums text-slate-400 line-through">
                          ₹{model.mrp.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-mono-nums mt-0.5">
                        {t.catalog.emiPrefix} ₹{model.emiFrom.toLocaleString('en-IN')}/mo
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleCheckEmi(model.id)}
                        className="px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.catalog.calcEmi}
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalModel(model)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{t.catalog.bookModel}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Auto TDS Simulator & Finance Calculator */}
        <TdsAndFinanceCalculator
          lang={lang}
          selectedPresetId={selectedPresetId}
          onPresetChange={setSelectedPresetId}
          selectedModelId={selectedModelId}
          onSelectModelId={setSelectedModelId}
          onBookModel={(m) => setModalModel(m)}
        />

        {/* Section 5: Nellore Showroom & Quick WhatsApp Booking */}
        <ShowroomAndPromoSection lang={lang} />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-base font-bold font-display text-slate-900">
              {DEALER_INFO.brand} · {DEALER_INFO.certification}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {DEALER_INFO.dealerName} ({lang === 'te' ? DEALER_INFO.dealerRoleTe : DEALER_INFO.dealerRole}) —{' '}
              {lang === 'te' ? DEALER_INFO.addressTe : DEALER_INFO.addressEn}
            </p>
            <p className="mt-2 text-xs text-slate-400">{t.footer.rights}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#tech" className="hover:text-slate-900 whitespace-nowrap">
              {t.nav.tech}
            </a>
            <a href="#models" className="hover:text-slate-900 whitespace-nowrap">
              {t.nav.models}
            </a>
            <a href="#calculator" className="hover:text-slate-900 whitespace-nowrap">
              {t.nav.calculator}
            </a>
            <a
              href={`tel:${DEALER_INFO.phoneDisplay}`}
              className="font-mono-nums font-semibold text-slate-900 hover:text-[#0284C7] whitespace-nowrap"
            >
              {DEALER_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* Product WhatsApp Booking Modal */}
      <WhatsAppBookingModal
        model={modalModel}
        lang={lang}
        onClose={() => setModalModel(null)}
      />
    </div>
  );
}
