import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Droplets, ShieldCheck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COPY,
  Lang,
  NELLORE_WATER_PRESETS,
  PURIFIER_MODELS,
  PurifierModel,
} from '../data/aquabestData';

interface TdsAndFinanceCalculatorProps {
  lang: Lang;
  selectedPresetId: string;
  onPresetChange: (presetId: string) => void;
  selectedModelId: string;
  onSelectModelId: (modelId: string) => void;
  onBookModel: (model: PurifierModel) => void;
}

export const TdsAndFinanceCalculator: React.FC<TdsAndFinanceCalculatorProps> = ({
  lang,
  selectedPresetId,
  onPresetChange,
  selectedModelId,
  onSelectModelId,
  onBookModel,
}) => {
  const t = COPY[lang].calc;

  const activePreset =
    NELLORE_WATER_PRESETS.find((p) => p.id === selectedPresetId) ?? NELLORE_WATER_PRESETS[0];

  const [customTds, setCustomTds] = useState<number>(activePreset.rawTds);
  const [downPayment, setDownPayment] = useState<number>(3500);
  const [tenureMonths, setTenureMonths] = useState<number>(9);

  const handlePresetButton = (id: string, rawTds: number) => {
    onPresetChange(id);
    setCustomTds(rawTds);
  };

  const purifiedTds = useMemo(() => {
    return Math.round(70 + Math.max(0, customTds - 250) * 0.024);
  }, [customTds]);

  const recommendedModel = useMemo(() => {
    if (customTds >= 800) return PURIFIER_MODELS[0]; // Optim
    if (customTds >= 500) return PURIFIER_MODELS[1]; // Alkaline Max
    return PURIFIER_MODELS[2]; // Copper Active
  }, [customTds]);

  const selectedModel =
    PURIFIER_MODELS.find((m) => m.id === selectedModelId) ?? PURIFIER_MODELS[0];

  const maxDownPayment = Math.max(2000, selectedModel.price - 3000);
  const safeDownPayment = Math.min(downPayment, maxDownPayment);
  const financedAmount = Math.max(0, selectedModel.price - safeDownPayment);
  // Flat low monthly service/processing schedule illustrative estimate
  const monthlyEmi = Math.round((financedAmount * 1.04) / tenureMonths);

  const whatsappFinanceHref = buildWhatsAppUrl(
    `Hello B. Rambabu Garu, I checked the Finance Calculator on the Dr. Aquabest Nellore website.\n` +
      `Model: ${selectedModel.name}\n` +
      `Price: ₹${selectedModel.price.toLocaleString('en-IN')}\n` +
      `Down Payment: ₹${safeDownPayment.toLocaleString('en-IN')}\n` +
      `Tenure: ${tenureMonths} months (Est. ₹${monthlyEmi.toLocaleString('en-IN')}/mo)\n` +
      `Raw Water TDS: ~${customTds} PPM\n` +
      `Please share finance eligibility & installation slots in Nellore.`
  );

  return (
    <section id="calculator" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0284C7]">{t.eyebrow}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: Auto TDS Water Quality Simulator */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-[#0284C7]" />
                  <span>{t.tdsHeading}</span>
                </h3>
                <span className="text-xs font-medium text-slate-500">Auto TDS + 3-in-1</span>
              </div>

              {/* Locality / Water Source Tabs */}
              <div className="mt-5 flex flex-wrap gap-1.5 bg-slate-200/70 p-1 rounded-xl">
                {NELLORE_WATER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetButton(preset.id, preset.rawTds)}
                    className={`flex-1 min-w-[120px] px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      selectedPresetId === preset.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang === 'te' ? preset.labelTe : preset.labelEn}
                  </button>
                ))}
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {lang === 'te' ? activePreset.sourceNoteTe : activePreset.sourceNoteEn}
              </p>

              {/* Raw TDS Slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="tds-slider" className="font-medium text-slate-700">
                    {t.rawTdsLabel}
                  </label>
                  <span className="font-mono-nums font-semibold text-amber-700">
                    {customTds} PPM
                  </span>
                </div>
                <input
                  id="tds-slider"
                  type="range"
                  min={180}
                  max={1800}
                  step={10}
                  value={customTds}
                  onChange={(e) => setCustomTds(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0284C7] cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] font-mono-nums text-slate-400">
                  <span>180 PPM</span>
                  <span>900 PPM</span>
                  <span>1800 PPM</span>
                </div>
              </div>

              {/* Comparison Metrics */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
                <div>
                  <p className="text-xs text-slate-500">{t.purifiedTdsLabel}</p>
                  <p className="mt-1 text-2xl font-semibold font-mono-nums text-[#0284C7]">
                    {purifiedTds} <span className="text-xs font-normal text-slate-500">PPM</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">{t.phLabel}</p>
                  <p className="mt-1 text-2xl font-semibold font-mono-nums text-slate-900">
                    8.5 <span className="text-xs font-normal text-slate-500">pH</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">{t.mineralsLabel}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 leading-snug">
                    Zinc · Copper · Alkaline
                  </p>
                </div>
              </div>
            </div>

            {/* Recommended Model Strip */}
            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">{t.recommendedLabel}</p>
                <p className="text-base font-semibold text-slate-900">
                  {lang === 'te' ? recommendedModel.nameTe : recommendedModel.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBookModel(recommendedModel)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{COPY[lang].catalog.bookModel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Easy Monthly Finance / EMI Estimator */}
          <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-sky-400" />
                  <span>{t.financeHeading}</span>
                </h3>
                <span className="text-xs text-sky-300 font-medium">Nellore Instant Approval</span>
              </div>

              {/* Model Selector */}
              <div className="mt-5">
                <label htmlFor="emi-model" className="block text-xs font-medium text-slate-300">
                  {t.selectModelLabel}
                </label>
                <select
                  id="emi-model"
                  value={selectedModel.id}
                  onChange={(e) => onSelectModelId(e.target.value)}
                  className="mt-2 w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400 cursor-pointer"
                >
                  {PURIFIER_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} — ₹{m.price.toLocaleString('en-IN')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Down Payment Slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="down-payment-slider" className="text-slate-300 font-medium">
                    {t.downPaymentLabel}
                  </label>
                  <span className="font-mono-nums font-semibold text-sky-300">
                    ₹{safeDownPayment.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="down-payment-slider"
                  type="range"
                  min={2000}
                  max={maxDownPayment}
                  step={500}
                  value={safeDownPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="mt-3 w-full accent-sky-400 cursor-pointer"
                />
              </div>

              {/* Tenure Segmented Selector */}
              <div className="mt-6">
                <p className="text-xs font-medium text-slate-300">{t.tenureLabel}</p>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {[3, 6, 9, 12].map((months) => (
                    <button
                      key={months}
                      type="button"
                      onClick={() => setTenureMonths(months)}
                      className={`py-2 rounded-lg text-xs font-semibold font-mono-nums transition-colors cursor-pointer ${
                        tenureMonths === months
                          ? 'bg-sky-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {months}M
                    </button>
                  ))}
                </div>
              </div>

              {/* Output Summary */}
              <div className="mt-7 pt-6 border-t border-slate-800 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400">{t.monthlyInstallmentLabel}</p>
                  <p className="mt-1 text-3xl sm:text-4xl font-semibold font-mono-nums text-white">
                    ₹{monthlyEmi.toLocaleString('en-IN')}
                    <span className="text-sm font-normal text-slate-400"> / mo</span>
                  </p>
                </div>
                <div className="text-right text-xs text-slate-400 font-mono-nums">
                  <p>Price: ₹{selectedModel.price.toLocaleString('en-IN')}</p>
                  <p className="mt-0.5">Balance: ₹{financedAmount.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Aadhaar + Bank KYC at Nellore showroom</span>
              </div>
              <a
                href={whatsappFinanceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.applyFinanceCta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
