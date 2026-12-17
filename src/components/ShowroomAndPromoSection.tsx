import React, { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Phone, QrCode, Share2 } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COPY,
  DEALER_INFO,
  Lang,
  PURIFIER_MODELS,
} from '../data/aquabestData';

interface ShowroomAndPromoSectionProps {
  lang: Lang;
}

const SERVICE_TYPES = [
  { id: 'new-purchase', en: 'New Purifier Demo & Purchase', te: 'కొత్త ప్యూరిఫైయర్ డెమో & కొనుగోలు' },
  { id: 'finance-emi', en: 'Easy Finance / EMI Inquiry', te: 'సులభమైన ఫైనాన్స్ / EMI వివరాలు' },
  { id: 'free-tds', en: 'Free Home Water TDS Check', te: 'ఉచిత హోమ్ వాటర్ TDS టెస్ట్' },
  { id: 'service-amc', en: 'Filter Change / Repair Service', te: 'ఫిల్టర్ మార్పు / రిపేర్ సర్వీస్' },
];

export const ShowroomAndPromoSection: React.FC<ShowroomAndPromoSectionProps> = ({ lang }) => {
  const t = COPY[lang].showroom;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [modelId, setModelId] = useState(PURIFIER_MODELS[0].id);
  const [serviceType, setServiceType] = useState(SERVICE_TYPES[0].id);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [showPromoKit, setShowPromoKit] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setErrorMsg(lang === 'te' ? 'దయచేసి మీ పేరు నమోదు చేయండి.' : 'Please enter your full name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setErrorMsg(
        lang === 'te'
          ? 'దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ ఇవ్వండి.'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    if (area.trim().length < 2) {
      setErrorMsg(
        lang === 'te'
          ? 'దయచేసి మీ నెల్లూరు ఏరియా లేదా ల్యాండ్‌మార్క్ ఇవ్వండి.'
          : 'Please enter your Nellore locality or landmark.'
      );
      return;
    }

    setErrorMsg('');
    const chosenModel = PURIFIER_MODELS.find((m) => m.id === modelId) ?? PURIFIER_MODELS[0];
    const chosenService = SERVICE_TYPES.find((s) => s.id === serviceType) ?? SERVICE_TYPES[0];

    const message =
      `నమస్కారం B. Rambabu గారు (Dr. Aquabest Nellore),\n` +
      `Name: ${name.trim()}\n` +
      `Mobile: ${cleanPhone}\n` +
      `Area: ${area.trim()}, Nellore\n` +
      `Request: ${chosenService.en}\n` +
      `Model: ${chosenModel.name}\n` +
      `Please confirm available installation / TDS test timing.`;

    setSubmittedMsg(message);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://draquabest-nellore.in';

  const promoSnippets = [
    {
      id: 'wa-status',
      title: 'WhatsApp Status & Instagram Caption',
      text: `💧 స్వచ్ఛమైన నీరు — మీ ఇంటి ఆరోగ్యానికి శ్రీరామరక్ష! 💧\nఇప్పుడు Dr. Aquabest (ISO 9001:2015 Certified) వాటర్ ప్యూరిఫైయర్స్ మీ నెల్లూరులోనే!\n✅ India's #1 Auto TDS Technology\n✅ Zinc + Copper + Alkaline 3-in-1 పోషకాలతో\n✅ Finance Available (సులభమైన వాయిదాల సదుపాయం)\n🌐 వెబ్‌సైట్‌లో మోడల్స్ చూడండి: ${siteUrl}\n📲 డైరెక్ట్ WhatsApp బుకింగ్: 7995226282\n📍 B. Rambabu (Sales & Services) — గాంధీ బొమ్మ, స్వతంత్ర పార్క్ దగ్గర, నెల్లూరు - 524001.`,
    },
    {
      id: 'fb-group',
      title: 'Facebook & Local Nellore Groups',
      text: `🚰 మీ ఇంటి వాటర్ ప్యూరిఫైయర్ అప్‌గ్రేడ్ చేయాలనుకుంటున్నారా?\nDr. Aquabest Optim మరియు లేటెస్ట్ RO+UV+UF+TDS మోడల్స్ ఇప్పుడు ఫైనాన్స్ సదుపాయంతో అందుబాటులో ఉన్నాయి. మీ నీటి TDS స్థాయిని ఆటోమేటిక్‌గా బ్యాలెన్స్ చేస్తూ, జింక్, కాపర్ మరియు ఆల్కలైన్ గుణాలను అందిస్తుంది.\n🔹 వేగవంతమైన ఇన్‌స్టాలేషన్ & నమ్మకమైన సర్వీస్\n🌐 Visit Website: ${siteUrl}\n📞 Call / WhatsApp: 7995226282\n📍 Gandhi Bomma, Near Swatantra Park, Nellore - 524001.`,
    },
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2200);
  };

  return (
    <section id="showroom" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Showroom Photo & Nellore Service Guarantees */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0284C7]">{t.eyebrow}</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                {t.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.subtitle}</p>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
              <img
                src="/src/assets/images/nellore_service_tech_1797505890271.jpg"
                alt="Dr. Aquabest authorized technician testing water TDS in Nellore home"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-5 text-white">
                <p className="text-xs font-medium text-sky-300">
                  {DEALER_INFO.dealerName} · {lang === 'te' ? DEALER_INFO.dealerRoleTe : DEALER_INFO.dealerRole}
                </p>
                <p className="text-sm font-semibold mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{lang === 'te' ? DEALER_INFO.addressTe : DEALER_INFO.addressEn}</span>
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-700">
              {t.promises.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`tel:${DEALER_INFO.phoneDisplay}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
                <span className="font-mono-nums">{DEALER_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setShowPromoKit((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-slate-500" />
                <span>{t.promoTab}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Validated WhatsApp Booking Form */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">{t.formTitle}</h3>
              <p className="mt-1 text-xs text-slate-500">
                {lang === 'te' ? DEALER_INFO.hoursTe : DEALER_INFO.hoursEn} · WhatsApp{' '}
                <span className="font-mono-nums font-medium text-slate-700">{DEALER_INFO.phoneDisplay}</span>
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="bk-name" className="block text-xs font-medium text-slate-700">
                    {t.nameLabel}
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'te' ? 'ఉదా: రమేష్ కుమార్' : 'e.g. Ramesh Kumar'}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-phone" className="block text-xs font-medium text-slate-700">
                      {t.phoneLabel}
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="98XXXXXXXX"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono-nums text-slate-900 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-area" className="block text-xs font-medium text-slate-700">
                      {t.areaLabel}
                    </label>
                    <input
                      id="bk-area"
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder={lang === 'te' ? 'మాగుంట లేఅవుట్ / దర్గామిట్ట' : 'Magunta Layout / Dargamitta'}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-service" className="block text-xs font-medium text-slate-700">
                    {t.serviceLabel}
                  </label>
                  <select
                    id="bk-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#0284C7]"
                  >
                    {SERVICE_TYPES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {lang === 'te' ? s.te : s.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="bk-model" className="block text-xs font-medium text-slate-700">
                    {COPY[lang].calc.selectModelLabel}
                  </label>
                  <select
                    id="bk-model"
                    value={modelId}
                    onChange={(e) => setModelId(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#0284C7]"
                  >
                    {PURIFIER_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {lang === 'te' ? m.nameTe : m.name} — ₹{m.price.toLocaleString('en-IN')}
                      </option>
                    ))}
                  </select>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.submitCta}</span>
                </button>
              </form>
            </div>

            {submittedMsg && (
              <div className="mt-5 p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sky-900">
                    {lang === 'te'
                      ? 'WhatsApp సందేశం సిద్ధంగా ఉంది:'
                      : 'Booking ready for WhatsApp:'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('submitted', submittedMsg)}
                    className="inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 font-medium cursor-pointer"
                  >
                    {copiedId === 'submitted' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'submitted' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="mt-1.5 whitespace-pre-line text-slate-600">{submittedMsg}</p>
              </div>
            )}
          </div>
        </div>

        {/* Optional Expandable Dealer Shareable Promo & QR Kit */}
        {showPromoKit && (
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-[#0284C7]" />
                  <span>Dr. Aquabest Nellore — WhatsApp & Social Share Kit</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Ready-to-copy Telugu + English promotional posts and QR link for shop standees & pamphlets.
                </p>
              </div>
              <span className="text-xs font-mono-nums text-slate-600">
                WhatsApp: {DEALER_INFO.phoneDisplay}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {promoSnippets.map((item) => (
                <div key={item.id} className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.text)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Post</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-3 text-xs text-slate-600 whitespace-pre-line leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
