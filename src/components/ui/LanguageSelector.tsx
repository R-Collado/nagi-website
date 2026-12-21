'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { languages } from '@/i18n/catalog';
import { useLanguage } from '@/data/language';

type Props = { compact?: boolean; above?: boolean; alignLeft?: boolean; onSelect?: () => void };

export function LanguageSelector({ compact, above, alignLeft, onSelect }: Props) {
    const { language, setLanguage, messages } = useLanguage();
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const id = useId();

    useEffect(() => {
        if (!open) return;
        function outside(event: PointerEvent) {
            if (!root.current?.contains(event.target as Node)) setOpen(false);
        }
        document.addEventListener('pointerdown', outside);
        return () => document.removeEventListener('pointerdown', outside);
    }, [open]);

    function close() {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
    }

    return (
        <div ref={root} className="relative w-fit"
            onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
            onKeyDown={event => {
                if (open && event.key === 'Escape') {
                    event.stopPropagation();
                    close();
                }
            }}>
            <button type="button" ref={trigger} aria-expanded={open} aria-controls={id}
                aria-label={`${messages.language}, ${languages[language]}`} onClick={() => setOpen(!open)}
                className="flex min-h-10 cursor-pointer items-center gap-2 hover:text-gold focus-visible:outline-gold">
                {compact ? language.toUpperCase() : languages[language]}
                <svg aria-hidden="true" viewBox="0 0 14 14" className={open ? 'size-3 rotate-180' : 'size-3'}>
                    <path d="M1 2l6 10 6-10" fill="none" stroke="currentColor" />
                </svg>
            </button>
            <div id={id} hidden={!open} role="group" aria-label={messages.language}
                className={`absolute z-50 w-40 border border-stone/60 bg-cream p-1 text-sm text-ink shadow-lg ${above ? 'bottom-full mb-2' : 'top-full mt-2'} ${alignLeft ? 'left-0' : 'right-0'}`}>
                {Object.entries(languages).map(([code, label]) => (
                    <button key={code} type="button" lang={code} aria-pressed={language === code}
                        className="flex min-h-11 w-full cursor-pointer items-center justify-between px-3 hover:bg-sand focus-visible:outline-gold aria-pressed:bg-sand"
                        onClick={() => { setLanguage(code); close(); onSelect?.(); }}>
                        {label}{language === code && <span aria-hidden="true">✓</span>}
                    </button>
                ))}
            </div>
        </div>
    );
}
