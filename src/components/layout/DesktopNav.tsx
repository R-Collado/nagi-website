import Link from 'next/link';
import { mainNav } from '@/data/navigation';

export function DesktopNav() {
    return (
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {mainNav.map((navItem) => (
                <Link
                    key={navItem.href}
                    href={navItem.href}
                    className="font-sans text-sm transition-colors hover:text-gold"
                >
                    {navItem.label}
                </Link>
            ))}
        </nav>
    );
}
