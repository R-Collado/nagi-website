import Image from 'next/image';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import gallery from '@/images/hotel/gallery.webp';
import lobby from '@/images/hotel/lobby.webp';

export function Hotel() {
    return (
        <section id="hotel" aria-labelledby="hotel-title" className="bg-cream py-14 lg:py-[8vw]">
            <div className="mx-auto grid max-w-300 gap-y-9 px-5 text-center sm:px-12 lg:w-[87%] lg:grid-cols-2 lg:gap-x-10 lg:gap-y-6 lg:px-0 lg:text-left xl:w-4/5">
                <ScrollReveal className="lg:self-end">
                    <p className="text-eyebrow uppercase text-ash">The hotel</p>
                    <h2 id="hotel-title" className="mt-5 font-serif text-heading font-light">
                        Built around a<br />
                        single <em>maple.</em>
                    </h2>
                </ScrollReveal>

                <ScrollReveal className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
                    <Image
                        src={gallery}
                        alt="Sunlit wooden corridor overlooking the courtyard pond"
                        sizes="(min-width: 1500px) 580px, (min-width: 1024px) 40vw, 45vw"
                        className="aspect-[2/3] w-full object-cover sm:aspect-[4/5]"
                    />
                    <Image
                        src={lobby}
                        alt="Lounge chairs beside the maple courtyard at dusk"
                        sizes="45vw"
                        className="mt-9 aspect-[2/3] w-full object-cover sm:aspect-[4/5] lg:hidden"
                    />
                </ScrollReveal>

                <div className="lg:self-start">
                    <ScrollReveal>
                        <p className="mx-auto max-w-[32ch] text-ash sm:max-w-[58ch] lg:hidden">
                            A morning walk along the water. A seat by the maple at dusk.
                            The same courtyard connects all 32 rooms.
                        </p>
                        <p className="hidden max-w-[38ch] text-ash lg:block">
                            NAGI is a 32-room hotel in Osaka. Come down early to watch
                            the morning light move across the water, or take a seat by
                            the maple at dusk.
                        </p>
                    </ScrollReveal>
                    <ScrollReveal className="mt-7 lg:mt-12">
                        <a
                            href="#rooms"
                            className="inline-flex items-center gap-4 border-b pb-1 text-sm transition-colors hover:text-taupe"
                        >
                            Explore the rooms
                            <ArrowUpRight className="size-4" />
                        </a>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
