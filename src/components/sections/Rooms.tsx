'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import { rooms } from '@/data/rooms';
import emptyPlan from '@/images/plan/00-none.webp';

const linkStyle = 'inline-flex cursor-pointer items-center gap-4 border-b pb-1 text-sm hover:text-taupe';
const titleStyle = 'font-serif text-title font-light';

export function Rooms() {
    const [selected, setSelected] = useState<number | null>(0);
    const [showPlan, setShowPlan] = useState(false);
    const [preview, setPreview] = useState<'room' | 'plan'>('room');
    const dialog = useRef<HTMLDialogElement>(null);
    const room = selected === null ? null : rooms[selected];

    function openPreview(mode: typeof preview) {
        setPreview(mode);
        dialog.current?.showModal();
        dialog.current?.scrollTo(0, 0);
    }

    const plan = (
        <figure>
            <div className="relative">
                <div className="grid isolate">
                    {[emptyPlan, ...rooms.map(item => item.plan)].map(image => (
                        <Image
                            key={image.src}
                            src={image}
                            alt="Hotel plan around the central courtyard"
                            aria-hidden={image !== (room?.plan ?? emptyPlan)}
                            sizes="(min-width: 1024px) 50vw, 95vw"
                            className="col-start-1 row-start-1 w-full mix-blend-plus-lighter motion-safe:transition-opacity motion-safe:duration-500 aria-hidden:opacity-0"
                        />
                    ))}
                </div>
                {rooms.map((item, index) => (
                    <button
                        key={item.number}
                        type="button"
                        style={item.marker}
                        aria-label={`Show ${item.number} ${item.name}`}
                        aria-pressed={selected === index}
                        onClick={() => setSelected(index)}
                        className="absolute size-11 -translate-1/2 cursor-pointer rounded-full hover:ring-1 hover:ring-taupe focus-visible:outline-2"
                    />
                ))}
            </div>
            <figcaption aria-live="polite" className="mx-auto mt-5 w-5/6 border-t border-stone pt-4 font-serif text-caption font-light">
                {room ? <>{room.number}　<em>{room.name} · {room.view}</em></> : 'Select a room'}
            </figcaption>
        </figure>
    );

    return (
        <section id="rooms" aria-labelledby="rooms-title" className="bg-sand py-14 lg:bg-cream lg:pt-12 lg:pb-24">
            <div className="mx-auto max-w-300 px-5 sm:px-12 lg:w-[87%] lg:px-0 xl:w-4/5">
                <div data-scroll-reveal="" className="flex items-end justify-center lg:justify-between">
                    <div className="text-center lg:text-left">
                        <p className="text-eyebrow uppercase text-ash">Stay</p>
                        <h2 id="rooms-title" className="mt-4 font-serif text-heading font-light">
                            Rooms &amp; <em>suites</em>
                        </h2>
                    </div>
                    <button disabled className="hidden items-center gap-4 border-b pb-1 text-sm lg:inline-flex">
                        View all rooms <ArrowUpRight className="size-4" />
                    </button>
                </div>

                <div className="mt-8 lg:hidden">
                    <div className="grid border-t border-stone/60 md:grid-cols-2 md:gap-x-6 md:gap-y-9 md:border-t-0 md:border-b md:pb-9">
                        {rooms.map((item, index) => (
                            <button
                                data-scroll-reveal=""
                                key={item.number}
                                className="grid cursor-pointer grid-cols-[32%_1fr] items-center gap-4 border-b border-stone/60 py-4 text-left md:block md:border-0 md:py-0"
                                onClick={() => {
                                    setSelected(index);
                                    openPreview('room');
                                }}
                            >
                                <Image src={item.photo} alt="" sizes="(min-width: 768px) 45vw, 32vw" className="aspect-[7/8] w-full object-cover sm:aspect-[7/5] md:aspect-[5/3]" />
                                <span className="grid grid-cols-[1fr_auto] items-center gap-y-2 md:mt-4 md:grid-cols-[auto_1fr_auto] md:gap-x-4">
                                    <span className="text-xs text-ash">{item.number}</span>
                                    <ArrowUpRight className="size-5 md:col-start-3 md:row-start-1" />
                                    <span className="col-span-2 font-serif text-caption font-light md:col-span-1 md:col-start-2 md:row-start-1">{item.name}</span>
                                    <span className="col-span-2 text-sm text-ash md:col-start-2">{item.view}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                    <button data-scroll-reveal="" onClick={() => openPreview('plan')} className="mx-auto mt-9 flex cursor-pointer items-center gap-8 border px-6 py-3.5 text-sm">
                        Inside NAGI <ArrowUpRight className="size-4" />
                    </button>
                </div>

                <div className="hidden lg:block">
                    <div data-scroll-reveal="" className="my-12 flex gap-16">
                        {['Photos', 'Inside NAGI'].map((label, index) => (
                            <button
                                key={label}
                                aria-pressed={showPlan === Boolean(index)}
                                onClick={() => setShowPlan(Boolean(index))}
                                className="motion-safe:transition-colors motion-safe:duration-300 cursor-pointer border-b border-transparent pb-1 text-ash aria-pressed:border-ink aria-pressed:text-ink"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    <div className="grid grid-cols-[52%_1fr] gap-x-[5%]">
                        <div data-scroll-reveal="" className="-ml-[14%] self-center xl:-ml-[17%]">
                            <div key={showPlan ? 'plan' : 'photos'} className="room-reveal">
                                {showPlan ? plan : (
                                    <div className="grid isolate">
                                        {rooms.map(item => (
                                            <Image
                                                key={item.number}
                                                src={item.photo}
                                                alt={item.name}
                                                aria-hidden={item !== (room ?? rooms[0])}
                                                sizes="55vw"
                                                className="col-start-1 row-start-1 aspect-[8/7] w-full object-cover mix-blend-plus-lighter motion-safe:transition-opacity motion-safe:duration-700 aria-hidden:opacity-0"
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col border-t border-stone/70">
                            {rooms.map((item, index) => (
                                <div data-scroll-reveal="" key={item.number} className="flex flex-1 flex-col justify-center border-b border-stone/70">
                                    <button
                                        aria-expanded={selected === index}
                                        aria-controls={`room-${item.number}`}
                                        onClick={() => setSelected(selected === index ? null : index)}
                                        className="flex w-full cursor-pointer items-baseline py-6 text-left"
                                    >
                                        <span className="w-10 text-sm">{item.number}</span>
                                        <span className={`${titleStyle} ${selected === index ? 'italic' : ''}`}>{item.name}</span>
                                        <span className="ml-auto" aria-hidden="true">{selected === index ? '−' : '+'}</span>
                                    </button>
                                    <div
                                        id={`room-${item.number}`}
                                        inert={selected !== index}
                                        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 motion-safe:ease-in-out ${selected === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}
                                    >
                                        <div className="min-h-0 overflow-hidden">
                                            <div className="pb-6 pl-10">
                                                <p className="text-sm whitespace-pre-wrap text-ash">{item.details ?? item.view}</p>
                                                {item.description && <p className="mt-5 max-w-[38ch]">{item.description}</p>}
                                                <button className={`${linkStyle} mt-6`} onClick={() => openPreview('room')}>
                                                    Discover room <ArrowUpRight className="size-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <dialog ref={dialog} aria-label="Inside NAGI" className="room-reveal fixed m-auto max-h-[90svh] w-[94vw] max-w-3xl bg-cream px-4 pb-8 text-ink backdrop:bg-black/60 sm:px-8">
                <div className="sticky top-0 z-10 flex justify-between bg-cream py-4 text-sm">
                    <span>Inside NAGI</span>
                    <button className="cursor-pointer underline underline-offset-4" onClick={() => dialog.current?.close()}>Close</button>
                </div>
                {preview === 'plan' ? plan : room && (
                    <article>
                        <Image src={room.photo} alt="" sizes="(min-width: 768px) 704px, 94vw" className="w-full" />
                        <h3 className={`${titleStyle} mt-4`}>{room.name}</h3>
                        <p className="mt-2 text-ash">{room.details ?? room.view}</p>
                        {room.description && <p className="mt-3">{room.description}</p>}
                    </article>
                )}
            </dialog>
        </section>
    );
}
