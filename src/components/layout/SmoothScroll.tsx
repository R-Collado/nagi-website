'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';

export function SmoothScroll() {
    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let lenis: Lenis | undefined;

        function syncMotion() {
            lenis?.destroy();
            lenis = undefined;
            if (reducedMotion.matches) return;

            lenis = new Lenis({
                autoRaf: true,
                anchors: true,
                lerp: 0.1,
                smoothWheel: true,
                syncTouch: false,
                stopInertiaOnNavigate: true,
                // Let overlays scroll independently of the page behind them.
                prevent: node => node.tagName === 'DIALOG' || node.id === 'mobile-menu',
            });
        }

        syncMotion();
        reducedMotion.addEventListener('change', syncMotion);
        return () => {
            reducedMotion.removeEventListener('change', syncMotion);
            lenis?.destroy();
        };
    }, []);

    return null;
}
