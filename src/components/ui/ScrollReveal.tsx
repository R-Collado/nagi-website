'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type ScrollRevealProps = {
    children: ReactNode;
    className?: string;
};

export function ScrollReveal({ children, className }: ScrollRevealProps) {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = container.current;
        if (!element || !('IntersectionObserver' in window)) return;

        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        // Leave restored scroll positions and deep-linked content visible.
        if (motion.matches || element.getBoundingClientRect().top < window.innerHeight) return;

        function reveal() {
            observer.disconnect();
            element?.removeAttribute('data-pending');
            element?.removeEventListener('focusin', reveal);
            motion.removeEventListener('change', reveal);
        }

        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) reveal();
        }, { rootMargin: '0px 0px -120px 0px' });

        element.setAttribute('data-pending', '');
        observer.observe(element);
        element.addEventListener('focusin', reveal);
        motion.addEventListener('change', reveal);

        return reveal;
    }, []);

    return (
        <div ref={container} className={className} data-scroll-reveal="">
            {children}
        </div>
    );
}
