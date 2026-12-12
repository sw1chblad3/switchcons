import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { onToast } from '../utils/toast';

interface ToastItem {
  id: number;
  message: string;
}

let nextId = 0;

export function ToastHost() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    return onToast((message) => {
      const id = nextId;
      nextId += 1;
      setToasts((prev) => [...prev, { id, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
      }, 3200);
    });
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 flex-col items-center gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="glass flex items-center gap-3 rounded-full border border-jade/30 bg-ink/90 px-6 py-3 text-sm text-ice shadow-2xl"
          >
            <ExternalLink className="h-4 w-4 shrink-0 text-jade-soft" />
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}