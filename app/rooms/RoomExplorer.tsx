'use client';

import Image from 'next/image';
import { useState } from 'react';
import { rooms } from '@/data/rooms';
import { RoomPlan } from '@/components/ui/RoomPlan';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

export function RoomExplorer() {
    const [selected, select] = useState(1);
    const [plan, setPlan] = useState(false);
    const [expanded, expand] = useState(false);
    const room = rooms[selected];

    return (
        <section id="rooms" aria-labelledby="room-title" className="mx-auto grid w-[90%] max-w-325 gap-x-[5%] gap-y-8 py-16 lg:grid-cols-[36fr_60fr] lg:grid-rows-[auto_1fr_auto] lg:py-24">
            <div data-scroll-reveal="" className="text-center lg:pt-4 lg:text-left">
                <p className="text-eyebrow uppercase text-ash">Stay　/　Osaka</p>
                <h2 id="room-title" className="mt-4 font-serif text-heading font-light lg:text-[min(5.3vw,4.8rem)]">Rooms &amp; <em>suites.</em></h2>
            </div>
            <div className="self-center border-t border-stone" data-scroll-reveal="">
                {rooms.map((item, index) => (
                    <button key={item.number} type="button" aria-pressed={index === selected} onClick={() => select(index)}
                        className="group flex w-full cursor-pointer items-center gap-5 border-b border-stone py-4 text-left text-taupe hover:text-ink aria-pressed:border-[#986932] aria-pressed:text-ink lg:py-5">
                        <span className="text-xs group-aria-pressed:text-[#906027]">{item.number}</span>
                        <span className="font-serif text-title font-light group-aria-pressed:italic lg:text-[min(3vw,2.75rem)]">{item.name}</span>
                        <span aria-hidden="true" className="ml-auto invisible text-xl text-[#986932] group-aria-pressed:visible">→</span>
                    </button>
                ))}
            </div>
            <div data-scroll-reveal="" className="flex min-w-0 flex-col lg:col-start-2 lg:row-span-3 lg:row-start-1">
                <div className="mb-5 flex items-center gap-4 text-sm sm:gap-8 sm:text-base">
                    {['Photography', 'Hotel plan'].map((label, index) => (
                        <button key={label} aria-pressed={plan === (index === 1)} onClick={() => setPlan(index === 1)}
                            className="cursor-pointer border-b border-transparent pb-1 text-taupe aria-pressed:border-[#986932] aria-pressed:text-ink">{label}</button>
                    ))}
                    <span className="ml-auto text-eyebrow">{room.number} / 04</span>
                </div>
                <div className="grid grow items-center lg:aspect-[1.3]">
                    {plan ? <RoomPlan selected={selected} onSelect={select} /> : (
                        <div className="isolate grid h-full">
                            {rooms.map(item => (
                                <Image key={item.number} src={item.photo} alt={item.name} aria-hidden={item !== room}
                                    sizes="(min-width: 1024px) 54vw, 90vw"
                                    className="col-start-1 row-start-1 aspect-[1.3] h-full w-full object-cover mix-blend-plus-lighter motion-safe:transition-opacity motion-safe:duration-700 aria-hidden:opacity-0" />
                            ))}
                        </div>
                    )}
                </div>
                <div className="mt-6 flex items-center gap-3 text-sm sm:gap-6">
                    <span>{room.number} / 04</span>
                    <span className="w-8 border-t border-stone" />
                    <span>{plan ? 'Hotel plan' : 'The room'}</span>
                    <div className="ml-auto flex gap-3">
                        {[-1, 1].map(step => (
                            <button key={step} aria-label={step < 0 ? 'Previous room' : 'Next room'}
                                onClick={() => select((selected + step + rooms.length) % rooms.length)}
                                className="size-11 cursor-pointer rounded-full border border-stone text-xl hover:border-taupe sm:size-14">
                                {step < 0 ? '←' : '→'}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <div data-scroll-reveal="" className="text-sm sm:text-base">
                <div aria-live="polite" aria-atomic="true">
                    <span className="sr-only">{room.name}</span>
                    <p className="whitespace-pre-wrap">{room.details}</p>
                    <p id="description" className="mt-4 text-taupe">{expanded ? room.description : room.summary}</p>
                </div>
                <div className="mt-9 flex items-center justify-between">
                    <button aria-expanded={expanded} aria-controls="description" onClick={() => expand(!expanded)} className="flex cursor-pointer items-center gap-2 border-b pb-1">
                        {expanded ? 'Show less' : 'Discover room'} <ArrowUpRight className="size-4" />
                    </button>
                    <a href="#compare">Compare rooms　↓</a>
                </div>
            </div>
        </section>
    );
}
