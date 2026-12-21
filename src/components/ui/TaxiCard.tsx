'use client';

import { locationNote } from '@/data/hotel';
import { closeDialog, openDialog } from '@/components/ui/openDialog';
import { useRef } from 'react';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

export function TaxiCard({ className }: { className: string }) {
    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <>
            <button type="button" aria-haspopup="dialog" className={`${className} cursor-pointer`}
                onClick={() => openDialog(dialog.current)}>
                Taxi card <ArrowUpRight className="size-4" />
            </button>
            <dialog ref={dialog} aria-labelledby="taxi-title" data-lenis-prevent
                onClick={event => {
                    if (event.target === event.currentTarget) closeDialog(event.currentTarget);
                }}
                className="fixed m-auto max-h-[90dvh] w-[90vw] max-w-lg bg-cream p-0 text-center text-ink backdrop:bg-night/75">
                <div className="relative px-6 py-10 sm:px-12 sm:py-12">
                    <button type="button" aria-label="Close taxi card" onClick={() => closeDialog(dialog.current)}
                        className="absolute top-2 right-2 size-12 cursor-pointer text-3xl font-light">×</button>
                    <p className="text-eyebrow uppercase text-[#875f35]">Taxi card</p>
                    <h2 id="taxi-title" className="mt-4 font-serif text-5xl font-light sm:text-6xl">
                        <span className="sr-only">Taxi card for </span>NAGI <em>Osaka</em>
                    </h2>
                    <div className="my-7 border-y border-ink/20 py-8">
                        <p lang="ja" className="font-serif text-2xl tracking-wider sm:text-3xl">大阪市中央区北浜</p>
                        <p className="mt-3 text-sm text-ash">Kitahama, Chuo-ku, Osaka, Japan</p>
                        <p lang="ja" className="mt-7 text-lg">最寄り駅　北浜駅（K14）</p>
                        <p className="mt-2 text-sm text-ash">Nearest station　·　Kitahama (K14)</p>
                    </div>
                    <p lang="ja" className="text-sm">ホテルの詳しい住所は未定です。</p>
                    <p className="mt-2 text-xs text-ash">{locationNote}</p>
                </div>
            </dialog>
        </>
    );
}
