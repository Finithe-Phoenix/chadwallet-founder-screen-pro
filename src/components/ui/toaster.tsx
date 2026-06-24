'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastVariant = 'success' | 'error' | 'info';

type Toast = {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
};

type ToastInput = { title: string; description?: string; variant?: ToastVariant };

type ToastContextValue = { toast: (input: ToastInput) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

// Module-level counter avoids Date.now()/Math.random() for stable keys.
let nextId = 0;

const variantStyles: Record<ToastVariant, { ring: string; icon: typeof Info; tone: string }> = {
  success: { ring: 'border-chad-green/35', icon: CheckCircle2, tone: 'text-chad-green' },
  error: { ring: 'border-chad-red/40', icon: AlertTriangle, tone: 'text-chad-red' },
  info: { ring: 'border-chad-gold/35', icon: Info, tone: 'text-chad-gold' }
};

export function ToasterProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const toast = useCallback((input: ToastInput) => {
    nextId += 1;
    const entry: Toast = { id: nextId, variant: 'info', ...input };
    setToasts((current) => [...current.slice(-2), entry]);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[min(92vw,360px)] flex-col gap-2"
        role="region"
      >
        {toasts.map((entry) => (
          <ToastCard key={entry.id} onDismiss={dismiss} toast={entry} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({ toast, onDismiss }: { toast: Toast; onDismiss: (id: number) => void }) {
  const { id } = toast;
  const { ring, icon: Icon, tone } = variantStyles[toast.variant];

  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(id), 4200);
    return () => window.clearTimeout(timer);
  }, [id, onDismiss]);

  return (
    <div
      className={cn(
        'glass pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-card animate-fadeUp',
        ring
      )}
      role="status"
    >
      <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', tone)} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-black text-white">{toast.title}</p>
        {toast.description ? <p className="mt-0.5 text-xs leading-5 text-white/55">{toast.description}</p> : null}
      </div>
      <button
        aria-label="Dismiss notification"
        className="shrink-0 rounded-full p-1 text-white/40 transition hover:text-white"
        onClick={() => onDismiss(id)}
        type="button"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  // No-op fallback keeps components safe if the provider is ever absent.
  return context ?? { toast: () => {} };
}
