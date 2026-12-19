'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

export function ScrollHeader({ children }: { children: ReactNode }) {
    const path = usePathname();
    const staticHeader = path === '/dining' || path === '/wellness' || path === '/location';
    const header = useRef<HTMLElement>(null);

    useEffect(() => {
        if (staticHeader || path === '/reservation') return;
        const element = header.current!;
        let pivot = window.scrollY;

        function update() {
            const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
            element.toggleAttribute('data-scrolled', y > 24);
            if (y > 24) element.toggleAttribute('data-entered', true);

            // Accumulate small trackpad movements before changing direction.
            if (y <= element.offsetHeight || element.querySelector('[aria-expanded="true"]')) {
                element.removeAttribute('data-away');
            } else if (Math.abs(y - pivot) < 12) {
                return;
            } else {
                element.toggleAttribute('data-away', y > pivot);
            }
            pivot = y;
        }

        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, [staticHeader, path]);

    if (path === '/reservation') return null;
    if (staticHeader) {
        return <header className="absolute inset-x-0 top-0 z-50 text-paper">{children}</header>;
    }

    return (
        <header ref={header} className="site-header fixed inset-x-0 top-0 z-50 text-paper">
            {children}
        </header>
    );
}
