'use client';

import { useLanguage } from '@/data/language';
import type { Messages } from '@/i18n/en';
import { BookingPolicyButton } from '@/components/ui/BookingPolicyDialog';
import { bookingPolicy } from '@/data/bookingPolicy';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';

function footerGroups(m: Messages) {
    return [
        {
            title: m.explore,
            links: [
                { label: m.roomsSuites, href: '/rooms' },
                { label: m.diningBar, href: '/dining' },
                { label: m.wellness, href: '/wellness' },
            ],
        },
        {
            title: m.visit,
            showPolicy: true,
            mobileTitle: m.planStay,
            links: [
                { label: m.access, href: '/location' },
                { label: m.guestInfo, href: '/rooms#guest-info' },
                { label: m.faq, href: '/rooms#guest-info' },
            ],
        },
        {
            title: m.contact,
            links: [
                { label: 'stay@nagi.example' },
                { label: 'Instagram' },
                { label: m.reservations, href: '/reservation' },
            ],
        },
    ];
}

export function Footer() {
    const { messages: m } = useLanguage();
    const groups = footerGroups(m);
    const path = usePathname();
    if (path === '/reservation') return null;
    if (path === '/dining' || path === '/wellness' || path === '/location') {
        return (
            <footer className="flex bg-night px-[5%] text-paper items-center justify-between gap-6 border-t border-stone/25 py-12 text-sm">
                <Logo />
                <span className="mr-auto hidden md:block">{m.address}</span>
                {path === '/dining' && <span className="hidden md:block">{m.diningTitle}</span>}
                <a href="#top" className="md:ml-[8%]">{m.backTop}　↑</a>
            </footer>
        );
    }

    return (
        <footer className="bg-night text-sm text-paper">
            <div data-scroll-reveal="" className="mx-auto max-w-300 px-5 sm:px-12 lg:w-[87%] lg:px-0 xl:w-4/5">
                <nav aria-label={m.footer} className="border-b border-paper/20 pt-14 md:grid md:grid-cols-[1.25fr_1fr_1fr_1fr] md:gap-4 md:pb-16">
                    <div className="pb-12 text-center md:pb-0 md:text-left">
                        <Logo />
                        <p className="mt-4 text-paper/85">{m.address}</p>
                    </div>
                    {groups.map(group => {
                        const links = (
                            <ul className="space-y-4 text-paper/85">
                                {group.links.map(({ label, href }) => (
                                    <li key={label}>
                                        {href ? (
                                            <Link href={href} className="hover:text-gold">{label}</Link>
                                        ) : (
                                            <span>{label}</span>
                                        )}
                                    </li>
                                ))}
                                {group.showPolicy && (
                                    <li><BookingPolicyButton className="hover:text-gold">{bookingPolicy.link}</BookingPolicyButton></li>
                                )}
                            </ul>
                        );

                        return (
                            <div key={group.title}>
                                <details className="group border-t border-paper/20 open:pb-5 md:hidden">
                                    <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
                                        {group.mobileTitle ?? group.title}
                                        <span aria-hidden="true" className="text-lg group-open:hidden">+</span>
                                        <span aria-hidden="true" className="hidden text-lg group-open:inline">−</span>
                                    </summary>
                                    {links}
                                </details>
                                <div className="hidden md:block">
                                    <h2 className="mb-6 mt-1 text-[0.65rem] uppercase tracking-widest text-gold">
                                        {group.title}
                                    </h2>
                                    {links}
                                </div>
                            </div>
                        );
                    })}
                </nav>
                <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 gap-y-12 py-8 text-xs text-paper/85 md:flex md:justify-between">
                    <div className="col-span-2 text-sm md:order-4 md:text-xs"><LanguageSelector above alignLeft /></div>
                    <a href="#top" className="flex items-center justify-end gap-3 whitespace-nowrap text-sm hover:text-gold md:order-5 md:text-xs">
                        {m.backTop} <span aria-hidden="true" className="text-xl">↑</span>
                    </a>
                    <span>© NAGI Osaka</span>
                    <Link href="/privacy-policy" className="hover:text-gold"><span className="md:hidden">{m.privacyShort}</span><span className="hidden md:inline">{m.privacy}</span></Link>
                    <Link href="/terms-of-use" className="hover:text-gold"><span className="md:hidden">{m.termsShort}</span><span className="hidden md:inline">{m.terms}</span></Link>
                </div>
            </div>
        </footer>
    );
}
