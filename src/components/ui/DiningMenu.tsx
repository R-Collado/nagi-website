'use client';

import { MenuContent } from '@/components/ui/MenuContent';
import { sumiMenu } from '@/data/sumiMenu';
import { yuMenu } from '@/data/yuMenu';
import { openDialog } from '@/components/ui/openDialog';
import { useRef } from 'react';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

const menus = {
    sumi: {
        name: 'Sumi', kanji: '炭', title: 'Restaurant menu', action: 'View menu',
        signature: 'Signature dish', sections: sumiMenu,
        theme: 'bg-cream text-ink [--menu-bg:var(--color-cream)] [--menu-muted:var(--color-ash)] [--menu-line:var(--color-stone)] [--menu-accent:#846944] [--menu-kanji:#957443] [--menu-row:128px]',
    },
    yu: {
        name: 'Yū', kanji: '夕', title: 'Drinks menu', action: 'View drinks',
        signature: 'Signature drink', sections: yuMenu,
        theme: 'bg-night text-paper scheme-dark [--menu-bg:var(--color-night)] [--menu-muted:#d6cfc3] [--menu-line:#524d44] [--menu-accent:#c2a87e] [--menu-kanji:#c2a87e] [--menu-row:108px]',
    },
};

export type VenueMenu = typeof menus[keyof typeof menus];

export function DiningMenu({ venue }: { venue: keyof typeof menus }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const menu = menus[venue];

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
                className={`fixed m-auto h-dvh max-h-dvh w-full max-w-full text-left font-sans backdrop:bg-night/90 ${menu.theme}`}>
                <MenuContent menu={menu} onClose={() => dialog.current?.close()} />
            </dialog>
        </>
    );
}
