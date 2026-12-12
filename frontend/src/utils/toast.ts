type ToastListener = (message: string) => void;

const listeners: ToastListener[] = [];

export function showToast(message: string): void {
  listeners.forEach((listener) => listener(message));
}

export function onToast(listener: ToastListener): () => void {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index >= 0) {
      listeners.splice(index, 1);
    }
  };
}