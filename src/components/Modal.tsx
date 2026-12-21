import { useEffect } from 'react';

import type { ModalProps } from '../types';

export function Modal({ open, onClose, closeOnBackdrop = false, closeOnEscape = false, labelledBy, children }: ModalProps) {
    useEffect(() => {
        if (!open || !closeOnEscape || !onClose) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                onClose?.();
            }
        }

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, closeOnEscape, onClose]);

    if (!open) return null;

    function handleBackdropClick() {
        if (closeOnBackdrop && onClose) {
            onClose();
        }
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            onClick={handleBackdropClick}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
            <div
                onClick={(event) => event.stopPropagation()}
                className="w-full max-w-sm rounded-2xl border-4 border-slate-900 bg-amber-50 p-6 text-center shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
            >
                {children}
            </div>
        </div>
    );
}
