'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { mainNav } from '@/data/navigation';

export function DesktopNav() {
    const path = usePathname();
    return (
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {mainNav.map((navItem) => (
                <Link
                    key={navItem.href}
                    href={navItem.href}
                    aria-current={path === navItem.href ? 'page' : undefined}
                    className="aria-[current=page]:underline underline-offset-8 font-sans text-sm transition-colors hover:text-gold"
                >
                    {navItem.label}
                </Link>
            ))}
        </nav>
    );
}
