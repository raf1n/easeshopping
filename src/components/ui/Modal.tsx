'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { MdClose } from 'react-icons/md';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Shown while it is rendered. The browser keeps the keyboard inside and closes it with Escape. */
export function Modal({ title, onClose, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
      className="m-auto w-[min(92vw,540px)] rounded-2xl bg-white p-0 backdrop:bg-black/50"
    >
      <div className="p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="display text-2xl">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="p-2">
            <MdClose size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
