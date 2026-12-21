'use client';

import { useLanguage } from '@/data/language';
import { ja } from '@/i18n/ja';
import { closeDialog, openDialog } from '@/components/ui/openDialog';
import { useRef } from 'react';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

export function HotelAddress() {
    const { messages, documentLanguage } = useLanguage();
    return (
        <address className="not-italic">
            <p className="lg:text-lg">{messages.districtAddress}</p>
            {documentLanguage !== 'ja' && <p lang="ja" className="mt-3 font-serif tracking-widest text-ash">{ja.districtAddress}</p>}
        </address>
    );
}

export function TaxiCard({ className }: { className: string }) {
    const { messages: m, documentLanguage } = useLanguage();
    const bilingual = documentLanguage !== 'ja';
    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <>
            <button type="button" aria-haspopup="dialog" className={`${className} cursor-pointer`}
                onClick={() => openDialog(dialog.current)}>
                {m.taxiCard} <ArrowUpRight className="size-4" />
            </button>
            <dialog ref={dialog} aria-labelledby="taxi-title" data-lenis-prevent
                onClick={event => {
                    if (event.target === event.currentTarget) closeDialog(event.currentTarget);
                }}
                className="fixed m-auto max-h-[90dvh] w-[90vw] max-w-lg bg-cream p-0 text-center text-ink backdrop:bg-night/75">
                <div className="relative px-6 py-10 sm:px-12 sm:py-12">
                    <button type="button" aria-label={m.closeTaxi} onClick={() => closeDialog(dialog.current)}
                        className="absolute top-2 right-2 size-12 cursor-pointer text-3xl font-light">×</button>
                    <p className="text-eyebrow uppercase text-[#875f35]">{m.taxiCard}</p>
                    <h2 id="taxi-title" className="mt-4 font-serif text-5xl font-light sm:text-6xl">
                        <span className="sr-only">{m.taxiTitle}</span><span aria-hidden="true">NAGI <em>Osaka</em></span>
                    </h2>
                    <div className="my-7 border-y border-ink/20 py-8">
                        <p lang="ja" className="font-serif text-2xl tracking-wider sm:text-3xl">{ja.districtAddress}</p>
                        {bilingual && <p className="mt-3 text-sm text-ash">{m.districtAddress}</p>}
                        <p lang="ja" className="mt-7 text-lg">{ja.nearestStation}</p>
                        {bilingual && <p className="mt-2 text-sm text-ash">{m.nearestStation}</p>}
                    </div>
                    <p lang="ja" className="text-sm">{ja.locationNote}</p>
                    {bilingual && <p className="mt-2 text-xs text-ash">{m.locationNote}</p>}
                </div>
            </dialog>
        </>
    );
}
