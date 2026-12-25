import type { ToastState } from '../hooks/useToast';

interface ToastProps {
  toast: ToastState | null;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div key={toast.id} className="toast-pill" role="status" aria-live="polite">
      <span className="toast-dot" aria-hidden="true" />
      <span>{toast.message}</span>
    </div>
  );
}
