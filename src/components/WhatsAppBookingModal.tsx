import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, DEALER_INFO, Lang, PurifierModel } from '../data/aquabestData';

interface WhatsAppBookingModalProps {
  model: PurifierModel | null;
  lang: Lang;
  onClose: () => void;
}

export const WhatsAppBookingModal: React.FC<WhatsAppBookingModalProps> = ({
  model,
  lang,
  onClose,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [locality, setLocality] = useState('');
  const [paymentMode, setPaymentMode] = useState<'cash' | 'finance'>('finance');

  if (!model) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `Hello B. Rambabu Garu (Dr. Aquabest Nellore),\n` +
      `I would like to book: ${model.name} (₹${model.price.toLocaleString('en-IN')})\n` +
      `Payment Option: ${paymentMode === 'finance' ? `Easy Finance (from ₹${model.emiFrom}/mo)` : 'Full Cash / UPI'}\n` +
      `Name: ${customerName.trim() || 'Nellore Customer'}\n` +
      `Area: ${locality.trim() || 'Nellore City'}\n` +
      `Please share installation & free TDS test availability.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#0284C7]">
              {DEALER_INFO.dealerName} · WhatsApp {DEALER_INFO.phoneDisplay}
            </p>
            <h3 id="modal-title" className="text-lg font-semibold text-slate-900 mt-1">
              {lang === 'te' ? model.nameTe : model.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 pb-4 border-b border-slate-200 flex items-baseline justify-between">
          <span className="text-2xl font-semibold font-mono-nums text-slate-900">
            ₹{model.price.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-slate-500 font-mono-nums">
            {lang === 'te' ? 'వాయిదా' : 'EMI from'} ₹{model.emiFrom.toLocaleString('en-IN')}/mo
          </span>
        </div>

        <form onSubmit={handleConfirm} className="mt-4 space-y-4">
          <div>
            <label htmlFor="m-name" className="block text-xs font-medium text-slate-700">
              {lang === 'te' ? 'మీ పేరు (ఐచ్ఛికం)' : 'Your Name (Optional)'}
            </label>
            <input
              id="m-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={lang === 'te' ? 'ఉదా: శ్రీనివాస్' : 'e.g. Srinivas'}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <div>
            <label htmlFor="m-area" className="block text-xs font-medium text-slate-700">
              {lang === 'te' ? 'నెల్లూరు ఏరియా' : 'Nellore Locality'}
            </label>
            <input
              id="m-area"
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder={lang === 'te' ? 'గాంధీ బొమ్మ / వేదాయపాలెం' : 'Gandhi Bomma / Vedayapalem'}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-700">
              {lang === 'te' ? 'చెల్లింపు విధానం' : 'Preferred Payment'}
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMode('finance')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  paymentMode === 'finance'
                    ? 'bg-sky-50 border-[#0284C7] text-[#0284C7]'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'te' ? 'సులభమైన ఫైనాన్స్ (EMI)' : 'Easy Finance (EMI)'}
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode('cash')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  paymentMode === 'cash'
                    ? 'bg-sky-50 border-[#0284C7] text-[#0284C7]'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'te' ? 'క్యాష్ / UPI' : 'Full Cash / UPI'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{lang === 'te' ? 'WhatsApp లో ఆర్డర్ పూర్తి చేయండి' : 'Continue to WhatsApp Booking'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
