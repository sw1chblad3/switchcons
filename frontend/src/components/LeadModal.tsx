import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle, X } from 'lucide-react';
import { submitLead } from '../api/client';
import type { LeadRequest, Service } from '../types';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: Service[];
  initialServiceId: number | null;
}

const inputClass = (invalid: boolean) =>
  `w-full rounded-xl border bg-ink px-4 py-3 text-ice placeholder:text-sage/60 focus:outline-none focus:border-jade transition-colors ${
    invalid ? 'border-red-500/70' : 'border-line'
  }`;

export function LeadModal({ isOpen, onClose, services, initialServiceId }: LeadModalProps) {
  const [formData, setFormData] = useState<LeadRequest>({
    name: '',
    phone: '',
    service_id: null,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LeadRequest, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSubmitResult(null);
      setErrors({});
      setFormData((prev) => ({ ...prev, service_id: initialServiceId }));
    }
  }, [isOpen, initialServiceId]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof LeadRequest, string>> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    }

    const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Введите корректный номер телефона';
    }

    if (formData.message && formData.message.length > 1000) {
      newErrors.message = 'Сообщение не должно превышать 1000 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const result = await submitLead(formData);
      setSubmitResult({ success: result.success, message: result.message });
      setFormData({ name: '', phone: '', service_id: null, message: '' });
    } catch (err) {
      setSubmitResult({
        success: false,
        message: err instanceof Error ? err.message : 'Ошибка отправки заявки',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof LeadRequest, value: string | number | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center p-4"
          >
            <div className="pointer-events-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-jade/20 bg-ink-2/95 shadow-2xl backdrop-blur-2xl">
              <div className="h-1 bg-gradient-to-r from-jade-deep via-jade to-jade-soft" />

              {!submitResult ? (
                <>
                  <div className="flex items-center justify-between px-8 pt-6">
                    <h3 className="font-display text-2xl font-semibold">Заявка на консультацию</h3>
                    <button onClick={onClose} className="p-1 text-sage transition-colors hover:text-ice">
                      <X size={24} />
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5 px-8 pb-8 pt-4">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-sage">Услуга</label>
                      <select
                        value={formData.service_id ?? ''}
                        onChange={(e) =>
                          handleChange('service_id', e.target.value === '' ? null : Number(e.target.value))
                        }
                        className={inputClass(false)}
                      >
                        <option value="">Услуга не выбрана</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-sm font-medium text-sage">Ваше имя *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Иван Иванов"
                        className={inputClass(Boolean(errors.name))}
                      />
                      {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="mb-1 block text-sm font-medium text-sage">Телефон *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+7 (999) 123-45-67"
                        className={inputClass(Boolean(errors.phone))}
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-400">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="mb-1 block text-sm font-medium text-sage">Сообщение</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Кратко опишите ситуацию..."
                        rows={3}
                        className={`${inputClass(Boolean(errors.message))} resize-none`}
                      />
                      {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-gradient-to-r from-jade to-jade-deep py-4 font-semibold text-ink transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
                    </button>
                    <p className="text-center text-xs text-sage">
                      Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.
                    </p>
                  </form>
                </>
              ) : (
                <div className="px-8 py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 14, stiffness: 200 }}
                    className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full border ${
                      submitResult.success ? 'border-jade/40 bg-jade/15' : 'border-red-500/40 bg-red-500/10'
                    }`}
                  >
                    {submitResult.success ? (
                      <CheckCircle className="h-10 w-10 text-jade-soft" />
                    ) : (
                      <AlertCircle className="h-10 w-10 text-red-400" />
                    )}
                  </motion.div>
                  <h4 className="mt-6 font-display text-2xl font-semibold">
                    {submitResult.success ? 'Заявка принята' : 'Что-то пошло не так'}
                  </h4>
                  <p className="mt-2 text-sage">{submitResult.message}</p>
                  <button
                    onClick={() => {
                      if (submitResult.success) {
                        onClose();
                      } else {
                        setSubmitResult(null);
                      }
                    }}
                    className="glass mt-8 rounded-full border border-line px-8 py-3 font-semibold text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
                  >
                    {submitResult.success ? 'Отлично' : 'Попробовать снова'}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}