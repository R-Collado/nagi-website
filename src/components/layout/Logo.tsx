import Link from 'next/link';

export function Logo() {
    return (
        <Link
            href="/#top"
            aria-label="NAGI, home"
            className="pl-[0.5em] font-sans text-lg tracking-[0.5em] lg:pl-0"
        >
            NAGI
        </Link>
    );
}
