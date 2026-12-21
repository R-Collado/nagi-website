'use client';

import { useLanguage } from '@/data/language';
import { Message } from '@/i18n/Message';
import Image from 'next/image';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import gallery from '@/images/hotel/gallery.webp';
import lobby from '@/images/hotel/lobby.webp';

export function Hotel() {
    const { messages } = useLanguage();
    return (
        <section id="hotel" aria-labelledby="hotel-title" className="bg-cream py-14 lg:py-[8vw]">
            <div className="mx-auto grid max-w-300 gap-y-9 px-5 text-center sm:px-12 lg:w-[87%] lg:grid-cols-2 lg:gap-x-10 lg:gap-y-6 lg:px-0 lg:text-left xl:w-4/5">
                <div data-scroll-reveal="" className="lg:self-end">
                    <p className="text-eyebrow uppercase text-ash"><Message id="hotel" /></p>
                    <h2 id="hotel-title" className="mt-5 font-serif text-heading font-light">
                        <Message id="hotelTitle" />
                    </h2>
                </div>

                <div data-scroll-reveal="" className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
                    <Image
                        src={gallery}
                        alt={messages.corridorAlt}
                        sizes="(min-width: 1500px) 580px, (min-width: 1024px) 40vw, 45vw"
                        className="aspect-[2/3] w-full object-cover sm:aspect-[4/5]"
                    />
                    <Image
                        src={lobby}
                        alt={messages.loungeAlt}
                        sizes="45vw"
                        className="mt-9 aspect-[2/3] w-full object-cover sm:aspect-[4/5] lg:hidden"
                    />
                </div>

                <div className="lg:self-start">
                    <div data-scroll-reveal="">
                        <p className="mx-auto max-w-[32ch] text-ash sm:max-w-[58ch] lg:hidden">
                            <Message id="hotelShort" />
                        </p>
                        <p className="hidden max-w-[38ch] text-ash lg:block">
                            <Message id="hotelText" />
                        </p>
                    </div>
                    <div data-scroll-reveal="" className="mt-7 lg:mt-12">
                        <a
                            href="#rooms"
                            className="inline-flex items-center gap-4 border-b pb-1 text-sm transition-colors hover:text-taupe"
                        >
                            <Message id="exploreRooms" />
                            <ArrowUpRight className="size-4" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
