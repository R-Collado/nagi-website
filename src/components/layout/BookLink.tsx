import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

export function BookLink() {
    return (
        <button
            type="button"
            disabled
            className="inline-flex items-center gap-1.5 font-sans text-button lg:border lg:border-paper/50 lg:px-5 lg:py-2.5 lg:text-sm"
        >
            <span className="lg:hidden">Book</span>
            <span className="hidden lg:inline">Book a Stay</span>
            <ArrowUpRight className="size-4" />
        </button>
    );
}
