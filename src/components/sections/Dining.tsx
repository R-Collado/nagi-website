'use client';

import { useLanguage } from '@/data/language';
import { Message } from '@/i18n/Message';
import Image from 'next/image';
import { useState } from 'react';
import { DiningMenu } from '@/components/ui/DiningMenu';
import { venues } from '@/data/dining';

export function Dining() {
    const { messages } = useLanguage();
    const [active, setActive] = useState(0);

    return (
        <section id="dining" aria-labelledby="dining-title" className="bg-cream py-14 text-center lg:pb-0">
            <div data-scroll-reveal="">
                <p className="text-eyebrow uppercase text-ash"><Message id="diningTitle" /></p>
                <h2 id="dining-title" className="mt-5 mb-10 font-serif text-heading font-light lg:mb-14">
                    <Message id="diningHeading" />
                </h2>
            </div>

            <div className="relative grid gap-x-6 gap-y-12 px-5 sm:grid-cols-2 sm:px-12 lg:block lg:bg-night lg:px-0 lg:text-left lg:text-paper">
                {venues.map((venue, index) => (
                    <article
                        data-scroll-reveal=""
                        key={venue.name}
                        className={index === active ? 'relative isolate' : 'relative isolate lg:hidden'}
                    >
                        <Image
                            src={venue.photo}
                            alt={messages[`${venue.id}Alt`]}
                            sizes="(min-width: 1024px) 100vw, (min-width: 640px) 46vw, 95vw"
                            className="aspect-[3/2] w-full object-cover object-[66%_center] sm:aspect-[9/10] lg:absolute lg:inset-0 lg:-z-20 lg:size-full lg:object-center"
                        />
                        <div className="absolute inset-0 -z-10 hidden bg-linear-to-t from-black/85 via-black/25 via-40% to-transparent lg:block" />
                        <div className="mx-auto mt-5 lg:mt-0 lg:flex lg:min-h-[max(32rem,50vw)] lg:w-[87%] lg:max-w-300 lg:flex-col lg:items-start lg:justify-end lg:pt-24 lg:pb-12 xl:w-4/5">
                            <p className="hidden text-eyebrow uppercase lg:block">{messages[venue.type]}</p>
                            <h3 className="font-serif text-heading font-light lg:mt-3">{venue.name}</h3>
                            <p className="mt-4 hidden lg:block">{messages[venue.description]}</p>
                            <p className="mt-3 flex flex-wrap justify-center gap-x-3 text-sm text-ash lg:text-paper">
                                {venue.hours.map(({ label, time }) => (
                                    <span key={label}>{label !== 'bar' && messages[label] + ' '}{time}</span>
                                ))}
                            </p>
                            <div className="mt-6 lg:mt-8">
                                <DiningMenu venue={venue.id} />
                            </div>
                        </div>
                    </article>
                ))}

                <div
                    data-scroll-reveal=""
                    role="group"
                    aria-label={messages.chooseVenue}
                    className="pointer-events-none absolute inset-x-0 bottom-12 mx-auto hidden w-[87%] max-w-300 justify-end gap-6 lg:flex xl:w-4/5"
                >
                    {venues.map((venue, index) => (
                        <button
                            key={venue.name}
                            type="button"
                            aria-pressed={active === index}
                            onClick={() => setActive(index)}
                            className="pointer-events-auto min-w-28 cursor-pointer border-b border-paper/40 py-2 text-left text-sm hover:border-paper aria-pressed:border-paper aria-pressed:shadow-[0_1px_currentColor]"
                        >
                            {venue.name}　/　{messages[venue.type]}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
