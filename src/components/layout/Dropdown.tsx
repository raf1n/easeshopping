'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface DropdownProps {
  label: string;
  trigger: ReactNode;
  triggerClassName?: string;
  menuClassName?: string;
  children: ReactNode;
}

/** Opens on click, and closes with Escape, a click outside, or a chosen link. */
export function Dropdown({ label, trigger, triggerClassName = '', menuClassName = '', children }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeWithEscape = (event: KeyboardEvent) => event.key === 'Escape' && setIsOpen(false);
    document.addEventListener('click', closeOutside);
    document.addEventListener('keydown', closeWithEscape);
    return () => {
      document.removeEventListener('click', closeOutside);
      document.removeEventListener('keydown', closeWithEscape);
    };
  }, [isOpen]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={triggerClassName}
      >
        {trigger}
      </button>
      {isOpen && (
        <div
          onClick={(event) => (event.target as Element).closest('a') && setIsOpen(false)}
          className={`absolute top-full z-50 bg-white shadow-menu ${menuClassName}`}
        >
          {children}
        </div>
      )}
    </div>
  );
}
