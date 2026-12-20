'use client';

import Image, { type StaticImageData } from 'next/image';
import { useRef, type PointerEvent, type ReactNode } from 'react';
import styles from './VenueHero.module.css';

export function VenueHero({ photo, children }: { photo: StaticImageData; children: ReactNode }) {
    const image = useRef<HTMLImageElement>(null);

    function follow(event: PointerEvent<HTMLElement>) {
        if (event.pointerType !== 'mouse' || !image.current) return;

        const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - left) / width - 0.5) * 2;
        const y = ((event.clientY - top) / height - 0.5) * 2;
        image.current.style.setProperty('--offset', `${x}% ${y}%`);
    }

    function reset() {
        image.current?.style.removeProperty('--offset');
    }

    return (
        <section onPointerMove={follow} onPointerLeave={reset} onPointerCancel={reset}
            className="relative isolate flex min-h-[max(19rem,88vw)] flex-col justify-end px-[6%] pb-10 md:min-h-[max(34rem,61vw)] md:px-[9%] md:pb-[9%]">
            <div className="absolute inset-0 -z-20 overflow-hidden">
                <Image ref={image} src={photo} alt="" fill preload sizes="(min-width: 768px) 50vw, 100vw"
                    className={`object-cover object-center ${styles.photo}`} />
            </div>
            {children}
        </section>
    );
}
