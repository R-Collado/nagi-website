'use client';

import { teaRitual } from '@/data/hotel';
import { useLanguage } from '@/data/language';

export function TeaTerms() {
    const { messages, yen } = useLanguage();
    return messages.teaTerms
        .replace('{duration}', messages.durationMinutes.replace('{count}', String(teaRitual.minutes)))
        .replace('{price}', yen(teaRitual.price));
}

export function TreatmentRate({ minutes, price }: { minutes: number; price: number }) {
    const { messages, yen } = useLanguage();
    return (
        <>
            <span>{messages.durationMinutes.replace('{count}', String(minutes))}</span>
            <span className="lg:min-w-20">{yen(price)}</span>
        </>
    );
}
