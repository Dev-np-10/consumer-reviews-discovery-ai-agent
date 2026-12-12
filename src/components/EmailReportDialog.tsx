import React, { useEffect, useRef, useState } from 'react';
import { Mail, X, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { sendReportEmail, REPORT_ID } from '../utils/emailReport';

interface EmailReportDialogProps {
  open: boolean;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EmailReportDialog: React.FC<EmailReportDialogProps> = ({ open, onClose }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setStatus('idle');
      setErrorMessage('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isValid = EMAIL_PATTERN.test(email.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || status === 'sending') return;
    setStatus('sending');
    setErrorMessage('');
    try {
      await sendReportEmail(email.trim());
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong while sending the report.');
    }
  };

  const handleClose = () => {
    if (status === 'sending') return;
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-report-title"
    >
      <div className="absolute inset-0 bg-neutral-950/50 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative bg-white rounded-xl shadow-xl border border-neutral-200 w-full max-w-md p-6 space-y-5">
        <button
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {status === 'success' ? (
          <div className="text-center space-y-4 py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-neutral-950">Report sent</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                The executive research dossier ({REPORT_ID}) is on its way to{' '}
                <strong className="text-neutral-900">{email.trim()}</strong>. It may take a minute or two to arrive.
              </p>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 text-white flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 id="email-report-title" className="text-sm font-bold text-neutral-950">
                  Email the Executive Report
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  We'll send a summary of the research dossier — headline benchmarks, category scorecard, metro
                  friction highlights, and product opportunities — straight to the inbox below.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="report-recipient" className="text-[11px] font-semibold text-neutral-700 uppercase tracking-wider">
                Recipient email
              </label>
              <input
                ref={inputRef}
                id="report-recipient"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent transition"
              />
            </div>

            {status === 'error' && (
              <div className="flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-900">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-2 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isValid || status === 'sending'}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Report</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
