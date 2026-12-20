import Link from 'next/link';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

export function BookLink() {
    return (
        <Link href="/reservation"
            className="group/book inline-flex items-center gap-1.5 font-sans text-button lg:border lg:border-paper/50 lg:px-5 lg:py-2.5 lg:text-sm
                lg:hover:border-gold lg:hover:bg-gold lg:hover:text-night lg:focus-visible:bg-gold lg:focus-visible:text-night
                motion-safe:transition-colors motion-safe:duration-600 motion-safe:ease-[cubic-bezier(0.37,0,0.63,1)]"
        >
            <span className="lg:hidden">Book</span>
            <span className="hidden lg:inline">Book a Stay</span>
            <ArrowUpRight className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/book:translate-x-0.5 motion-safe:group-hover/book:-translate-y-0.5" />
        </Link>
    );
}
