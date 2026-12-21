'use client';

import { useLanguage } from '@/data/language';
import { Message } from '@/i18n/Message';
import Link from 'next/link';
import { getImageProps } from 'next/image';
import courtyardDesktop from '@/images/hero/courtyard-desktop.webp';
import courtyardMobile from '@/images/hero/courtyard-mobile.webp';
import reception from '@/images/hotel/reception.webp';
import lobby from '@/images/hotel/lobby.webp';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

const slides = [
    { photo: courtyardDesktop, portrait: courtyardMobile, label: 'mapleCourt' as const },
    { photo: reception, label: 'reception' as const },
    { photo: lobby, label: 'lobby' as const },
].map(({ photo, portrait, label }, index) => {
    const common = { alt: '', sizes: '100vw' };
    const { props: mobile } = getImageProps({
        ...common,
        src: portrait ?? photo,
        loading: 'eager',
        fetchPriority: index === 0 ? 'high' : 'low',
    });
    const { props: desktop } = getImageProps({
        ...common,
        src: photo,
    });
    return { label, mobile, desktop: desktop.srcSet ?? desktop.src };
});

function numberLabel(value: number) {
    return String(value).padStart(2, '0');
}

export function Hero() {
    const { messages } = useLanguage();
    const [backgroundReady, setBackgroundReady] = useState(false);
    const [active, setActive] = useState(0);
    const start = useRef<{ x: number; y: number } | null>(null);

    useEffect(() => {
        if (!backgroundReady || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const timer = window.setTimeout(() => setActive((active + 1) % slides.length), 5000);
        return () => window.clearTimeout(timer);
    }, [active, backgroundReady]);

    function move(step: number) {
        setActive(current => (current + step + slides.length) % slides.length);
    }

    return (
        <section
            data-background-ready={backgroundReady}
            aria-label={messages.heroLabel}
            aria-roledescription={messages.carousel}
            className="relative isolate touch-pan-y touch-pinch-zoom bg-night text-paper"
            onKeyDown={event => {
                if (event.altKey || event.metaKey || event.ctrlKey) return;
                if (event.key === 'ArrowLeft') move(-1);
                if (event.key === 'ArrowRight') move(1);
            }}
            onTouchStart={event => {
                const touch = event.touches[0];
                start.current = event.touches.length === 1
                    ? { x: touch.clientX, y: touch.clientY }
                    : null;
            }}
            onTouchEnd={event => {
                if (!start.current) return;
                const touch = event.changedTouches[0];
                const dx = touch.clientX - start.current.x;
                const dy = touch.clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > Math.max(48, Math.abs(dy))) move(dx < 0 ? 1 : -1);
            }}
        >
            {/* Blend only the photos so the dark backdrop never shows through the fade. */}
            <div className="absolute inset-0 -z-20 isolate">
                {slides.map(({ label, mobile, desktop }, index) => (
                    <picture
                        key={label}
                        className={`absolute inset-0 mix-blend-plus-lighter motion-safe:transition-opacity motion-safe:duration-[1200ms] motion-safe:ease-in-out ${index === active ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <source media="(min-width: 40rem), (orientation: landscape)" srcSet={desktop} sizes="100vw" />
                        <img
                            {...mobile}
                            alt=""
                            ref={image => {
                                // Cached photos can finish loading before hydration.
                                if (index === active && image?.complete) setBackgroundReady(true);
                            }}
                            onLoad={() => index === active && setBackgroundReady(true)}
                            onError={() => index === active && setBackgroundReady(true)}
                            className="size-full object-cover sm:object-[65%_center] lg:object-center"
                        />
                    </picture>
                ))}
            </div>
            <div className="absolute inset-0 -z-10 bg-linear-to-b from-night/80 via-transparent via-50% to-night/90" />
            <div className="absolute inset-0 -z-10 hidden bg-linear-to-r from-black/50 to-transparent to-65% lg:block" />

            <div className="mx-auto flex min-h-svh max-w-360 flex-col items-center justify-between gap-16 px-5 pt-[max(7rem,16svh)] pb-7 text-center sm:px-12 lg:items-start lg:px-10 lg:pt-[max(8rem,31svh)] lg:pb-8 lg:text-left">
                <div>
                    <p className="hero-fade text-eyebrow uppercase lg:text-base" onAnimationStart={event => { if (event.animationName === "hero-fallback") setBackgroundReady(true); }}>
                        <span className="lg:hidden">{messages.kitahama}</span>
                        <span className="hidden lg:inline">{messages.osaka}</span>
                    </p>
                    <h1 className="hero-fade [--stagger:160ms] mt-4 font-serif text-hero leading-none font-light lg:mt-6 lg:text-[clamp(4.5rem,7vw,7.5rem)]">
                        <Message id="homeTitle" />
                    </h1>
                </div>

                <div className="hero-fade [--stagger:340ms] flex w-full flex-col items-center gap-4 lg:flex-row lg:justify-between">
                    <Link href="/reservation" className="inline-flex items-center gap-6 border border-paper/80 px-6 py-3.5 text-sm lg:hidden">
                        {messages.bookStay}
                        <ArrowUpRight className="size-4" />
                    </Link>
                    <a href="#hotel" className="hidden items-center gap-4 text-sm hover:text-gold lg:inline-flex">
                        <span aria-hidden="true" className="overflow-hidden text-2xl">
                            <span className="block motion-safe:animate-explore-arrow">↓</span>
                        </span>
                        {messages.exploreHotel}
                    </a>
                    <span className="sr-only" aria-live="polite" aria-atomic="true">
                        {messages.photoPosition.replace('{photo}', messages[slides[active].label])
                            .replace('{index}', String(active + 1)).replace('{total}', String(slides.length))}
                    </span>
                    <div className="flex lg:hidden">
                        {slides.map(({ label }, index) => (
                            <button
                                key={label}
                                type="button"
                                aria-label={messages.showPhoto.replace('{photo}', messages[label])}
                                aria-pressed={active === index}
                                onClick={() => setActive(index)}
                                className="group grid h-11 w-9 cursor-pointer place-items-center"
                            >
                                <span className="h-px w-8 bg-paper/50 group-aria-pressed:h-0.5 group-aria-pressed:bg-paper" />
                            </button>
                        ))}
                    </div>
                    <div className="hidden items-center gap-5 lg:flex">
                        <button type="button" aria-label={messages.previousPhoto} onClick={() => move(-1)} className="size-11 cursor-pointer text-2xl hover:text-gold">←</button>
                        <div aria-hidden="true" className="flex items-center gap-3 text-xs">
                            {numberLabel(active + 1)}
                            <div className="flex w-16 bg-paper/40">
                                {slides.map(({ label }, index) => (
                                    <span key={label} className={`h-px flex-1 ${index === active ? 'bg-paper' : ''}`} />
                                ))}
                            </div>
                            {numberLabel(slides.length)}
                        </div>
                        <button type="button" aria-label={messages.nextPhoto} onClick={() => move(1)} className="-mr-3 size-11 cursor-pointer text-2xl hover:text-gold">→</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
