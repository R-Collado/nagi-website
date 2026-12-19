import Link from 'next/link';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

export function BookLink() {
    return (
        <Link
            href="#booking"
            className="inline-flex items-center gap-1.5 font-sans text-button lg:border lg:border-paper/50 lg:px-5 lg:py-2.5 lg:text-sm lg:transition-colors lg:hover:border-gold lg:hover:text-gold"
        >
            <span className="lg:hidden">Book</span>
            <span className="hidden lg:inline">Book a Stay</span>
            <ArrowUpRight className="size-4" />
        </Link>
    );
}
