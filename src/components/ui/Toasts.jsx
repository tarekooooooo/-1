import { useApp } from '../../lib/store';
import Icon from './Icon';

const tones = {
  success: 'border-brand-green/40 bg-brand-green/15 text-brand-green',
  error: 'border-brand-red/40 bg-brand-red/15 text-brand-red',
  info: 'border-brand/40 bg-brand/15 text-brand-cyan',
};

export default function Toasts() {
  const { toasts } = useApp();
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-24 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 md:bottom-6">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`animate-fade-up flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold shadow-panel backdrop-blur ${
            tones[toast.tone] || tones.info
          }`}
        >
          <Icon name={toast.tone === 'error' ? 'info' : 'check'} size={16} />
          {toast.message}
        </div>
      ))}
    </div>
  );
}
