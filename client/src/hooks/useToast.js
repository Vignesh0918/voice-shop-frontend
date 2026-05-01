import toast from 'react-hot-toast';

export function useToast() {
  const success = (message) => {
    toast.success(message, {
      duration: 3000,
      style: {
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-body)',
      },
    });
  };

  const error = (message) => {
    toast.error(message, {
      duration: 4000,
      style: {
        background: 'var(--color-surface)',
        color: 'var(--color-error)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-body)',
      },
    });
  };

  const info = (message) => {
    toast(message, {
      duration: 3000,
      icon: 'ℹ️',
      style: {
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-body)',
      },
    });
  };

  return { success, error, info };
}

export default useToast;
