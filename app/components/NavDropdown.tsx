'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export interface NavDropdownLink {
  href: string;
  label: string;
  icon?: ReactNode;
}

interface NavDropdownProps {
  label: string;
  links: NavDropdownLink[];
  align?: 'left' | 'right';
}

export default function NavDropdown({ label, links, align = 'left' }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (links.length === 0) return null;

  return (
    <div ref={containerRef} className="relative group">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-gray-700 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {label}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div
        className={`${
          open ? 'flex' : 'hidden group-hover:flex group-focus-within:flex'
        } flex-col absolute ${align === 'right' ? 'right-0' : 'left-0'} top-full w-56 rounded-xl border border-gray-200 bg-white shadow-lg z-30`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl"
          >
            {link.icon ? <span className="inline-flex items-center gap-2">{link.icon}{link.label}</span> : link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
