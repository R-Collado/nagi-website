'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { rememberRoom, useSelectedRoomIndex } from '@/data/roomSelection';
import { rooms as inventory } from '@/data/rooms';
import { useRoomCopy } from '@/i18n/useRoomCopy';
import { Message } from '@/i18n/Message';
import { RoomPlan } from '@/components/ui/RoomPlan';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

export function RoomExplorer() {
    const { rooms, m } = useRoomCopy();
    const selected = useSelectedRoomIndex();
    const [plan, setPlan] = useState(false);
    const [photoIndex, setPhotoIndex] = useState(0);
    const room = rooms[selected];
    const slide = room.gallery[photoIndex];

    const [previous, setPrevious] = useState<typeof slide | null>(null);

    useEffect(() => {
        const requested = new URLSearchParams(window.location.search).get('room');
        const match = inventory.find(item => item.number === requested);
        if (match) rememberRoom(match.number);
    }, []);

    function select(index: number) {
        if (index === selected) return;
        setPrevious(!plan && window.matchMedia('(prefers-reduced-motion: no-preference)').matches ? slide : null);
        rememberRoom(rooms[index].number);
        setPhotoIndex(0);
    }

    function movePhoto(step: number) {
        const count = room.gallery.length;
        setPhotoIndex(current => (current + step + count) % count);
    }

    return (
        <section id="rooms" aria-labelledby="room-title" className="mx-auto grid w-[90%] max-w-325 gap-x-[5%] gap-y-8 py-16 lg:grid-cols-[36fr_60fr] lg:grid-rows-[auto_1fr_auto] lg:py-24">
            <div data-scroll-reveal="" className="text-center lg:pt-4 lg:text-left">
                <p className="text-eyebrow uppercase text-ash">{m.stayOsaka}</p>
                <h2 id="room-title" className="mt-4 font-serif text-heading font-light lg:text-[min(5.3vw,4.8rem)]"><Message id="roomsPageHeading" /></h2>
            </div>
            <div className="self-center border-t border-stone" data-scroll-reveal="">
                {rooms.map((item, index) => (
                    <button key={item.number} type="button" aria-pressed={index === selected} onClick={() => select(index)}
                        className="group motion-safe:transition-colors motion-safe:duration-500 flex w-full cursor-pointer items-center gap-5 border-b border-stone py-4 text-left text-taupe hover:text-ink aria-pressed:border-[#986932] aria-pressed:text-ink lg:py-5">
                        <span className="text-xs group-aria-pressed:text-[#906027]">{item.number}</span>
                        <span className="font-serif text-title font-light group-aria-pressed:italic lg:text-[min(3vw,2.75rem)]">{item.name}</span>
                        <span aria-hidden="true" className="ml-auto opacity-0 text-xl text-[#986932] motion-safe:transition-opacity motion-safe:duration-500 group-aria-pressed:opacity-100">→</span>
                    </button>
                ))}
            </div>
            <div id="room-photos" data-scroll-reveal="" className="flex min-w-0 scroll-mt-24 flex-col lg:col-start-2 lg:row-span-3 lg:row-start-1">
                <div className="mb-5 flex items-center gap-4 text-sm sm:gap-8 sm:text-base">
                    {[m.photos, m.hotelPlan].map((label, index) => (
                        <button key={label} aria-pressed={plan === (index === 1)} onClick={() => { setPrevious(null); setPlan(index === 1); }}
                            className="cursor-pointer border-b border-transparent pb-1 text-taupe aria-pressed:border-[#986932] aria-pressed:text-ink">{label}</button>
                    ))}
                    <span className="ml-auto text-eyebrow">{room.number} / 04</span>
                </div>
                <div className="grid grow items-center lg:aspect-[1.3]">
                    {plan ? <RoomPlan selected={selected} onSelect={select} /> : (
                        <div className="relative aspect-[1.3] w-full overflow-hidden bg-sand">
                            {previous && (
                                <Image
                                    src={previous.photo}
                                    alt=""
                                    fill
                                    sizes="(min-width: 1024px) 54vw, 90vw"
                                    className="object-cover"
                                />
                            )}
                            <div
                                key={room.number}
                                className={`absolute inset-0 ${previous ? 'room-wipe' : ''}`}
                                onAnimationEnd={event => {
                                    if (event.animationName === 'room-wipe') setPrevious(null);
                                }}
                            >
                                <Image
                                    src={slide.photo}
                                    alt={`${room.name} — ${m[slide.caption]}`}
                                    fill
                                    sizes="(min-width: 1024px) 54vw, 90vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    )}
                </div>
                {!plan && (
                    <div className="mt-6 flex items-center gap-3 text-sm sm:gap-6">
                        <span aria-live="polite" aria-atomic="true" className="flex items-center gap-3 sm:gap-6">
                            {String(photoIndex + 1).padStart(2, '0')} / {String(room.gallery.length).padStart(2, '0')}
                            <span className="w-8 border-t border-stone" />
                            {m[slide.caption]}
                        </span>
                        <div className="ml-auto flex gap-3">
                            {[-1, 1].map(step => (
                                <button key={step} type="button" aria-label={step < 0 ? m.previousPhoto : m.nextPhoto}
                                    onClick={() => movePhoto(step)}
                                    className="size-11 cursor-pointer rounded-full border border-stone text-xl hover:border-taupe sm:size-14">
                                    {step < 0 ? '←' : '→'}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            <div data-scroll-reveal="" className="text-sm sm:text-base">
                <div aria-live="polite" aria-atomic="true">
                    <span className="sr-only">{room.name}</span>
                    <div className="grid">
                        {rooms.map(item => (
                            <div key={item.number} aria-hidden={item !== room}
                                className="col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-300 motion-safe:delay-300 aria-hidden:opacity-0">
                                <p className="whitespace-pre-wrap">{item.details}</p>
                                <p className="mt-4 text-taupe">{m[item.summary]}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-9 flex items-center justify-between">
                    <Link href={`/reservation?room=${room.number}`} className="flex items-center gap-2 border-b pb-1">
                        {m.bookRoom} <ArrowUpRight className="size-4" />
                    </Link>
                    <a href="#compare">{m.compareRooms}　↓</a>
                </div>
            </div>
        </section>
    );
}
