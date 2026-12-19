'use client';

import { useEffect } from 'react';

export function ScrollReveal() {
    useEffect(() => {
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motion.matches || !('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
                    reveal(entry.target);
                }
            }
        }, { rootMargin: '0px 0px -120px 0px' });

        function reveal(element: Element) {
            observer.unobserve(element);
            element.removeAttribute('data-pending');
            element.removeEventListener('focusin', onFocus);
        }

        function onFocus(event: Event) {
            if (event.currentTarget instanceof Element) reveal(event.currentTarget);
        }

        // Skip restored positions, deep links and hidden responsive variants.
        const pending = Array.from(document.querySelectorAll('[data-scroll-reveal]'))
            .filter(element => element.getBoundingClientRect().top >= window.innerHeight);

        for (const element of pending) {
            element.setAttribute('data-pending', '');
            element.addEventListener('focusin', onFocus);
            observer.observe(element);
        }

        function cleanup() {
            observer.disconnect();
            pending.forEach(reveal);
            motion.removeEventListener('change', cleanup);
        }

        motion.addEventListener('change', cleanup);
        return cleanup;
    }, []);

    return null;
}
