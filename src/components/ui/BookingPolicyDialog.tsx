'use client';

import { useLanguage } from '@/data/language';
import { createContext, useContext, useRef, type ReactNode } from 'react';
import { Message } from '@/i18n/Message';
import { bookingPolicy as policy, type PolicySection } from '@/data/bookingPolicy';
import { closeDialog, openDialog } from '@/components/ui/openDialog';

const PolicyContext = createContext<((trigger: HTMLButtonElement, section?: PolicySection) => void) | null>(null);

export function BookingPolicyButton({ children, section, className = '' }: {
    children: ReactNode;
    section?: PolicySection;
    className?: string;
}) {
    const show = useContext(PolicyContext);
    if (!show) throw new Error('BookingPolicyButton requires BookingPolicyDialog');
    return (
        <button type="button" aria-haspopup="dialog" className={`cursor-pointer text-left ${className}`}
            onClick={event => show(event.currentTarget, section)}>
            {children}
        </button>
    );
}

export function BookingPolicyDialog({ children }: { children: ReactNode }) {
    const { locale, messages } = useLanguage();
    const dialog = useRef<HTMLDialogElement>(null);
    const content = useRef<HTMLDivElement>(null);
    const opener = useRef<HTMLButtonElement>(null);

    function show(trigger: HTMLButtonElement, section?: PolicySection) {
        opener.current = trigger;
        openDialog(dialog.current);
        const body = content.current;
        if (!body) return;
        const target = section && body.querySelector<HTMLElement>(`[data-policy="${section}"]`);
        body.scrollTop = target ? target.offsetTop : 0;
    }

    return (
        <PolicyContext.Provider value={show}>
            {children}
            <dialog ref={dialog} aria-labelledby="policy-title" data-lenis-prevent
                onClose={() => opener.current?.focus({ preventScroll: true })}
                onClick={event => {
                    if (event.target === event.currentTarget) closeDialog(dialog.current);
                }}
                className="fixed m-auto h-dvh max-h-dvh w-full max-w-full overflow-hidden bg-cream text-ink backdrop:bg-night/90 min-[851px]:h-[91dvh] min-[851px]:max-h-220 min-[851px]:w-[94vw] min-[851px]:max-w-220">
                <div className="flex h-full flex-col">
                    <div className="flex shrink-0 justify-end px-3 pt-2">
                        <button type="button" aria-label={messages.closePolicy} onClick={() => closeDialog(dialog.current)}
                            className="size-12 cursor-pointer text-3xl font-light">×</button>
                    </div>
                    <div ref={content} role="region" aria-labelledby="policy-title" tabIndex={0}
                        className="relative overflow-y-auto overscroll-contain px-[7%] pb-14 focus-visible:-outline-offset-2 md:px-[11%]">
                        <h2 id="policy-title" className="pb-9 text-center font-serif text-4xl leading-none font-light md:text-6xl">
                            <Message id="policyHeading" emphasisClass="block" />
                        </h2>
                        <p className="pb-8 text-center text-sm text-ash">{messages.policyDemo}</p>
                        {policy.sections.map(({ id }) => (
                            <section key={id} data-policy={id} className="border-t border-stone py-7">
                                <h3 className="font-serif text-3xl leading-tight font-light md:text-4xl">{messages[`policy_${id}`]}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-ash md:text-base">{messages[`policy_${id}Text`]}</p>
                            </section>
                        ))}
                        <p className="border-t border-stone pt-6 text-sm text-ash">{messages.policyUpdated}　<time dateTime={policy.updated}>
                            {new Date(policy.updated).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' })}
                        </time></p>
                    </div>
                </div>
            </dialog>
        </PolicyContext.Provider>
    );
}
