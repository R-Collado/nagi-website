import { RoomRows, BreakfastAnswer } from './RoomDetails';
import { Message } from '@/i18n/Message';
import { BookingPolicyButton } from '@/components/ui/BookingPolicyDialog';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import Image from 'next/image';
import bedroom from '@/images/hero/bedroom-desktop.webp';
import tea from '@/images/wellness/04-matcha-and-wagashi.webp';
import linen from '@/images/rooms/classic-room.webp';
import bath from '@/images/wellness/01-hero.webp';
import { Booking } from '@/components/sections/Booking';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { RoomExplorer } from './RoomExplorer';

export const metadata = {
    title: 'Rooms & suites | NAGI Osaka',
    description: 'Compare the four rooms and suites at NAGI in Kitahama, Osaka, including floor area, beds, views and private outdoor baths.',
};

const amenities = [
    { label: 'japaneseTea', image: tea },
    { label: 'cottonRobes', image: linen },
    { label: 'bathAmenities', image: bath },
] as const;

const questions = [
    ['cancelQuestion', 'cancelAnswer'],
    ['timesQuestion', 'timesAnswer'],
    ['bathQuestion', 'bathAnswer'],
    ['preferenceQuestion', 'preferenceAnswer'],
    ['breakfastQuestion', 'breakfastAnswer'],
    ['luggageQuestion', 'luggageAnswer'],
] as const;

export default function RoomsPage() {
    return (
        <main>
            <ScrollReveal />
            <section className="relative isolate bg-night text-paper">
                <Image src={bedroom} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-[65%_54%]" />
                <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/70 to-black/20" />
                <div className="mx-auto flex min-h-[max(28rem,39vw)] w-[89%] max-w-320 flex-col justify-end pb-12 pt-32">
                    <p className="hero-fade text-eyebrow uppercase"><Message id="kitahama" /></p>
                    <h1 className="hero-fade mt-6 font-serif text-hero font-light [--stagger:160ms]"><Message id="roomsTitle" /></h1>
                    <a href="#rooms" className="hero-fade mt-[7vw] inline-flex items-center gap-5 self-start text-base [--stagger:340ms]">
                        <span className="overflow-hidden text-2xl" aria-hidden="true"><span className="block motion-safe:animate-explore-arrow">↓</span></span>
                        <Message id="exploreRooms" />
                    </a>
                </div>
            </section>
            <RoomExplorer />
            <section className="mx-auto w-[90%] max-w-325 border-t border-stone py-16 lg:py-20">
                <div data-scroll-reveal="" className="text-center">
                    <p className="text-eyebrow uppercase text-ash"><Message id="inRoom" /></p>
                    <h2 className="mt-4 font-serif text-heading font-light"><Message id="includedHeading" /></h2>
                </div>
                <div className="my-12 grid gap-6 md:grid-cols-[1fr_1.6fr_1fr]">
                    {amenities.map(({ label, image }, index) => (
                        <figure key={label} data-scroll-reveal="">
                            <div className="relative aspect-[3/2] md:aspect-auto md:h-[min(27vw,25rem)]">
                                <Image src={image} alt="" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
                            </div>
                            <figcaption className="mt-4 flex items-center gap-5 font-serif text-caption font-light">
                                <span className="font-sans text-xs text-taupe">0{index + 1}</span><Message id={label} />
                            </figcaption>
                        </figure>
                    ))}
                </div>
                <div data-scroll-reveal="" className="flex flex-col gap-4 border-t border-stone pt-10 text-base sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-eyebrow uppercase text-ash"><Message id="alsoIncluded" /></span>
                    <span><Message id="wifi" /></span><span><Message id="airConditioning" /></span><span><Message id="housekeeping" /></span>
                </div>
            </section>
            <section id="compare" className="bg-sand py-20 lg:pb-28">
                <div className="mx-auto w-[88%] max-w-310">
                    <div data-scroll-reveal="">
                        <p className="text-eyebrow uppercase text-ash"><Message id="atGlance" /></p>
                        <h2 id="comparison-title" className="mt-4 font-serif text-heading font-light"><Message id="compareHeading" /></h2>
                    </div>
                    <div data-scroll-reveal="" className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="comparison-title">
                        <table className="w-full min-w-200 text-left text-base" aria-labelledby="comparison-title">
                            <thead className="border-t border-stone text-eyebrow uppercase text-ash">
                                <tr>{(['roomColumn', 'area', 'guests', 'beds', 'view', 'outdoorBath'] as const).map(label => (
                                    <th key={label} scope="col" className="py-4 font-normal"><Message id={label} /></th>
                                ))}</tr>
                            </thead>
                            <RoomRows />
                        </table>
                    </div>
                </div>
            </section>
            <section id="guest-info" className="mx-auto grid w-[88%] max-w-310 gap-10 py-20 lg:grid-cols-[37%_1fr] lg:py-28">
                <div data-scroll-reveal="">
                    <p className="text-eyebrow uppercase text-ash"><Message id="guestInfo" /></p>
                    <h2 className="mt-6 font-serif text-heading font-light"><Message id="beforeStay" breakClass="hidden lg:block" /></h2>
                </div>
                <div className="border-t border-stone">
                    {questions.map(([question, answer]) => (
                        <details key={question} data-scroll-reveal="" className="group border-b border-stone">
                            <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-serif text-caption font-light [&::-webkit-details-marker]:hidden">
                                <Message id={question} /><span aria-hidden="true" className="font-sans text-xl group-open:rotate-45">+</span>
                            </summary>
                            <p className="pb-6 text-ash">{answer === 'breakfastAnswer' ? <BreakfastAnswer /> : <Message id={answer} />}</p>
                            {question === 'cancelQuestion' && (
                                <BookingPolicyButton className="mb-6 inline-flex items-center gap-4 border-b pb-1 text-sm">
                                    <Message id="fullPolicy" /> <ArrowUpRight className="size-4" />
                                </BookingPolicyButton>
                            )}
                        </details>
                    ))}
                </div>
            </section>
            <Booking />
        </main>
    );
}
