import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  const overlayRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      globalThis.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = 'unset';
      globalThis.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  return isOpen
    ? createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <button
            ref={overlayRef}
            type="button"
            className="fixed inset-0 w-full h-full bg-black/60 backdrop-blur-sm transition-opacity cursor-default focus:outline-none"
            onClick={onClose}
            onKeyDown={(e) => e.key === 'Enter' && onClose()}
            aria-label="Close modal"
          />
          <dialog
            className="relative z-10 w-full max-w-lg transform rounded-sm bg-white/10 border border-white/20 backdrop-blur-xl p-6 shadow-2xl transition-all"
            aria-modal="true"
            open={isOpen}
            aria-label={title}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-sm text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {children}
          </dialog>
        </div>,
        document.body
      )
    : null;
};

export default Modal;
