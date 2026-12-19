'use client';

import { BookingPolicyButton } from '@/components/ui/BookingPolicyDialog';
import { bookingPolicy } from '@/data/bookingPolicy';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';

const groups = [
    {
        title: 'Explore',
        links: [
            { label: 'Rooms & suites', href: '/rooms' },
            { label: 'Dining & bar', href: '/dining' },
            { label: 'Wellness', href: '/wellness' },
        ],
    },
    {
        title: 'Your visit',
        showPolicy: true,
        mobileTitle: 'Plan your stay',
        links: [
            { label: 'Location & access', href: '/location' },
            { label: 'Guest information', href: '/rooms#guest-info' },
            { label: 'FAQs', href: '/rooms#guest-info' },
        ],
    },
    {
        title: 'Contact',
        links: [
            { label: 'stay@nagi.example' },
            { label: 'Instagram' },
            { label: 'Reservations', href: '/reservation' },
        ],
    },
];

export function Footer() {
    const path = usePathname();
    if (path === '/reservation') return null;
    if (path === '/dining' || path === '/wellness' || path === '/location') {
        return (
            <footer className="flex bg-night px-[5%] text-paper items-center justify-between gap-6 border-t border-stone/25 py-12 text-sm">
                <Logo />
                <span className="mr-auto hidden md:block">Kitahama, Osaka, Japan</span>
                {path === '/dining' && <span className="hidden md:block">Dining &amp; Bar</span>}
                <a href="#top" className="md:ml-[8%]">Back to top　↑</a>
            </footer>
        );
    }

    return (
        <footer className="bg-night text-sm text-paper">
            <div data-scroll-reveal="" className="mx-auto max-w-300 px-5 sm:px-12 lg:w-[87%] lg:px-0 xl:w-4/5">
                <nav aria-label="Footer" className="border-b border-paper/20 pt-14 md:grid md:grid-cols-[1.25fr_1fr_1fr_1fr] md:gap-4 md:pb-16">
                    <div className="pb-12 text-center md:pb-0 md:text-left">
                        <Logo />
                        <p className="mt-4 text-paper/85">Kitahama, Osaka, Japan</p>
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
                        Back to top <span aria-hidden="true" className="text-xl">↑</span>
                    </a>
                    <span>© NAGI Osaka</span>
                    <Link href="/privacy-policy" className="hover:text-gold">Privacy<span className="hidden md:inline"> policy</span></Link>
                    <Link href="/terms-of-use" className="hover:text-gold">Terms<span className="hidden md:inline"> of use</span></Link>
                </div>
            </div>
        </footer>
    );
}
