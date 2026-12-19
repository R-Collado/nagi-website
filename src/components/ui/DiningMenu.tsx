'use client';

import { openDialog } from '@/components/ui/openDialog';
import { useRef } from 'react';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

const menus = {
    sumi: {
        sections: ['Starters', 'From the charcoal grill', 'To share'],
        name: 'Sumi', title: 'Restaurant menu', action: 'View menu',
        item: 'Charcoal-grilled sea bass', price: '¥3,600',
        description: 'Seasonal greens, white miso and sudachi',
    },
    yu: {
        sections: ['Japanese whisky', 'Spirits', 'Mocktails'],
        name: 'Yū', title: 'Drinks menu', action: 'View drinks',
        item: 'Yuzu highball', price: '¥1,800',
        description: 'Japanese whisky, fresh yuzu and soda',
    },
};

export function DiningMenu({ venue }: { venue: keyof typeof menus }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const menu = menus[venue];
    const theme = venue === 'yu' ? 'bg-night text-paper scheme-dark' : 'bg-cream text-ink';

    return (
        <>
            <button type="button" aria-haspopup="dialog" aria-label={`${menu.action} · ${menu.name}`}
                onClick={() => {
                    openDialog(dialog.current);
                    dialog.current?.scrollTo(0, 0);
                }}
                className="relative inline-flex cursor-pointer items-center gap-4 border-b pb-1 text-sm whitespace-nowrap lg:text-base">
                {menu.action} <ArrowUpRight className="size-4" />
            </button>
            <dialog ref={dialog} aria-label={`${menu.name} ${menu.title}`}
                onClick={event => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
                className={`fixed m-auto h-dvh max-h-dvh w-full max-w-full text-left font-sans backdrop:bg-night/90 min-[851px]:h-auto min-[851px]:max-h-[91dvh] min-[851px]:w-[94vw] min-[851px]:max-w-300 ${theme}`}>
                <header className={`sticky top-0 z-10 pt-5 pb-8 text-center ${theme}`}>
                    <button type="button" aria-label="Close menu" onClick={() => dialog.current?.close()}
                        className="absolute top-2 right-3 size-12 cursor-pointer text-3xl font-light">×</button>
                    <h2 className="font-serif text-6xl leading-none font-light md:text-[94px]">{menu.name}</h2>
                    <p className="mt-3 text-[10px] tracking-[0.2em] uppercase">{menu.title}</p>
                </header>
                <div className="space-y-10 px-[6%] pb-12">
                    {venue === 'yu' && (
                        <p className="mb-4 text-sm">
                            <span aria-hidden="true" className="mr-2 text-gold">✦</span>
                            Recommended
                        </p>
                    )}
                    {menu.sections.map((category, sectionIndex) => (
                        <div key={category}>
                            <h3 className={`mb-4 text-eyebrow uppercase ${venue === 'yu' ? 'text-gold' : 'text-taupe'}`}>{category}</h3>
                            <ul className="grid gap-x-[7%] min-[851px]:grid-flow-col min-[851px]:grid-cols-2 min-[851px]:grid-rows-3">
                                {Array.from({ length: 6 }, (_, index) => (
                                    <li key={index} className="border-t border-stone/50 py-4">
                                        <div className="flex items-baseline justify-between gap-2">
                                            <span className="font-serif text-[clamp(23px,2.52vw,31px)] leading-tight font-light">
                                                {menu.item}
                                                {venue === 'yu' && sectionIndex === 0 && index < 4 && (
                                                    <span className="ml-2 align-middle font-sans text-sm text-gold">
                                                        <span aria-hidden="true">✦</span>
                                                        <span className="sr-only"> (Recommended)</span>
                                                    </span>
                                                )}
                                            </span>
                                            <span className="text-sm">{menu.price}</span>
                                        </div>
                                        <p className="mt-1 text-sm opacity-80">{menu.description}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </dialog>
        </>
    );
}
