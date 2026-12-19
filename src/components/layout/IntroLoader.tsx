'use client';

import { useSyncExternalStore } from 'react';
import { mainNav } from '@/data/navigation';
import './intro.css';

const introPages = ['/', ...mainNav.map(item => item.href), '/privacy-policy', '/terms-of-use'];

// Run before first paint on each full page load. Client navigation keeps the root layout.
const startIntro = `(() => {
    const dialog = document.getElementById('nagi-intro');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const path = location.pathname.replace(/\\.html$/, '').replace(/\\/$/, '') || '/';
    if (motion.matches || !${JSON.stringify(introPages)}.includes(path === '/index' ? '/' : path)) return;

    function finish() {
        clearTimeout(timeout);
        motion.removeEventListener('change', finish);
        window.removeEventListener('pagehide', finish);
        dialog.close();
        window.dispatchEvent(new Event('nagi:intro-finished'));
    }

    const timeout = setTimeout(finish, 1800);
    motion.addEventListener('change', finish);
    window.addEventListener('pagehide', finish);
    dialog.addEventListener('animationend', event => {
        if (event.target === dialog) finish();
    });
    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        finish();
    });
    dialog.showModal();
})();`;

function subscribe(done: () => void) {
    window.addEventListener('nagi:intro-finished', done);
    return () => window.removeEventListener('nagi:intro-finished', done);
}

// Late subscribers also see completion, including sessions that skip the intro.
export function useIntroFinished() {
    return useSyncExternalStore(subscribe, () => !document.querySelector('#nagi-intro[open]'), () => false);
}

export function IntroLoader({ wordmark }: { wordmark: string }) {
    const finished = useIntroFinished();
    if (finished) return null;

    return (
        <>
            {/* showModal sets the open attribute before hydration. */}
            <dialog id="nagi-intro" aria-label="NAGI" suppressHydrationWarning>
                <div>
                    <div aria-hidden="true" style={{ maskImage: `url(data:image/svg+xml;base64,${wordmark})` }} />
                    <span />
                </div>
            </dialog>
            <script dangerouslySetInnerHTML={{ __html: startIntro }} />
        </>
    );
}
