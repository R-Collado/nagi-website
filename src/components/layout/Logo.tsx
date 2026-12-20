'use client';

import { useLanguage } from '@/data/language';
import Link from 'next/link';

export function Logo() {
    const { messages } = useLanguage();
    return (
        <Link
            href="/#top"
            aria-label={messages.home}
            className="pl-[0.5em] font-sans text-lg tracking-[0.5em] lg:pl-0"
        >
            NAGI
        </Link>
    );
}
