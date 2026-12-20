import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import baths from '@/images/wellness/01-hero.webp';
import tea from '@/images/wellness/03-tea-ritual.webp';
import treatments from '@/images/wellness/05-in-room-treatments.webp';

const experiences = [
    {
        title: 'Private baths',
        photo: baths,
        href: '/wellness#baths',
        alt: 'Water flowing into a steaming bath beneath a lantern',
        layout: 'sm:row-span-2 sm:row-start-2 lg:row-span-3 lg:row-start-1',
        crop: 'object-[center_70%] lg:aspect-[2/3]',
    },
    {
        title: 'Tea rituals',
        photo: tea,
        href: '/wellness#tea',
        alt: 'Matcha being whisked in a ceramic bowl',
        layout: 'sm:col-start-2 sm:row-start-2 lg:row-start-1',
        crop: 'object-[center_57%] lg:aspect-[5/3]',
    },
    {
        title: 'In-room treatments',
        photo: treatments,
        href: '/wellness#treatments',
        alt: 'Warm oil being poured into a therapist’s palm',
        layout: 'sm:col-start-2 sm:row-start-3 lg:col-start-3 lg:row-span-3 lg:row-start-1 lg:self-end',
        crop: 'lg:aspect-[4/5]',
    },
];

export function Wellness() {
    return (
        <section id="wellness" aria-labelledby="wellness-title" className="bg-night px-5 py-14 text-paper sm:px-12 lg:px-9 lg:pb-24">
            <div data-scroll-reveal="" className="text-center">
                <span aria-hidden="true" className="text-3xl text-gold">凪</span>
                <h2 id="wellness-title" className="mt-4 font-serif text-heading font-light">
                    Where time <em className="block sm:inline">slows down.</em>
                </h2>
            </div>

            <div className="mx-auto mt-5 grid max-w-330 gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-[1.33fr_1.17fr_1fr] lg:grid-rows-[auto_1fr_auto] lg:gap-x-9">
                <div data-scroll-reveal="" className="mx-auto mb-6 max-w-[36ch] text-center text-paper/85 sm:col-span-2 sm:row-start-1 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:mx-0 lg:mb-0 lg:max-w-[28ch] lg:text-left">
                    <p>In Japanese, <em>nagi</em> describes the stillness of the sea when the wind falls away.</p>
                    <p className="mt-5 hidden lg:block">A private bath, a cup of tea, a moment entirely your own.</p>
                </div>

                {experiences.map(({ title, photo, alt, layout, crop, href }) => (
                    <Link href={href} data-scroll-reveal="" key={title} className={`relative flex flex-col ${layout}`}>
                        <Image
                            src={photo}
                            alt={alt}
                            sizes="(min-width: 1440px) 465px, (min-width: 1024px) 33vw, (min-width: 640px) 45vw, 95vw"
                            className={`aspect-video w-full flex-1 object-cover sm:aspect-[4/3] ${crop}`}
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/35 font-serif text-title font-light sm:items-end sm:pb-5 lg:static lg:mt-4 lg:justify-between lg:bg-transparent lg:pb-0 lg:text-caption lg:italic">
                            <span>{title}</span>
                            <ArrowUpRight className="hidden size-5 lg:block" />
                        </span>
                    </Link>
                ))}

                <Link href="/wellness" data-scroll-reveal="" className="mt-6 inline-flex items-center gap-4 justify-self-center border-b pb-1 text-sm sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-3 lg:mt-0 lg:self-end lg:justify-self-start">
                    Explore wellness <ArrowUpRight className="size-4" />
                </Link>
            </div>
        </section>
    );
}
