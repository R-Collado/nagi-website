'use client';

import { useLanguage } from '@/data/language';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { mainNav } from '@/data/navigation';

export function MobileMenu() {
    const { messages } = useLanguage();
    const toggle = useRef<HTMLButtonElement>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMenuOpen) return;

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsMenuOpen(false);
        };

        const closeOnNavigation = (event: MouseEvent) => {
            if (event.target instanceof Element && event.target.closest('header a[href]')) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('click', closeOnNavigation);
        document.addEventListener('keydown', closeOnEscape);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('click', closeOnNavigation);
            document.removeEventListener('keydown', closeOnEscape);
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    return (
        <>
            <button
                ref={toggle}
                type="button"
                className="-ml-2 justify-self-start p-2 lg:hidden"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? messages.closeMenu : messages.openMenu}
                onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    {isMenuOpen ? (
                        <path d="M6 6l12 12M18 6 6 18" />
                    ) : (
                        <path d="M4 9h16M4 15h16" />
                    )}
                </svg>
            </button>

            {isMenuOpen && (
                <nav
                    id="mobile-menu"
                    aria-label={messages.mobileNavigation}
                    className="fixed inset-0 -z-10 flex flex-col bg-night px-5 pt-24 lg:hidden"
                >
                    <ul className="flex flex-col">
                        {mainNav.map((navItem) => (
                            <li
                                key={navItem.href}
                                className="border-b border-paper/15"
                            >
                                <Link
                                    href={navItem.href}
                                    className="block py-5 font-serif text-title font-light"
                                >
                                    {messages[navItem.label]}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-5 text-sm">
                        <LanguageSelector above alignLeft onSelect={() => {
                            setIsMenuOpen(false);
                            toggle.current?.focus({ preventScroll: true });
                        }} />
                    </div>
                </nav>
            )}
        </>
    );
}
