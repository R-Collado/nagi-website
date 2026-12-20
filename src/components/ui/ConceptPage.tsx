import { Message } from '@/i18n/Message';
import type { ReactNode } from 'react';
import Link from 'next/link';

export function ConceptPage({ title, children }: { title: ReactNode; children: ReactNode }) {
    return (
        <main>
            <div className="bg-night px-[6%] pt-36 pb-14 text-paper lg:pt-48 lg:pb-20">
                <div className="mx-auto max-w-3xl">
                    <p className="hero-fade text-eyebrow uppercase text-gold">NAGI Osaka</p>
                    <h1 className="hero-fade [--stagger:160ms] mt-6 font-serif text-5xl leading-tight font-light md:text-7xl">
                        {title}
                    </h1>
                </div>
            </div>
            <div className="px-[6%] py-14 md:py-20">
                <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-ash">
                    {children}
                    <Link href="/" className="inline-block border-b pt-6 pb-1 text-sm text-ink">←　<Message id="backHome" /></Link>
                </div>
            </div>
        </main>
    );
}
