import { privateBathFAQ, shiatsu, teaRitual } from '@/data/hotel';
import { Message } from '@/i18n/Message';
import { experienceCancellation } from '@/data/bookingPolicy';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import hero from '@/images/wellness/01-hero.webp';
import bath from '@/images/wellness/02-japanese-baths.webp';
import tea from '@/images/wellness/03-tea-ritual.webp';
import matcha from '@/images/wellness/04-matcha-and-wagashi.webp';
import massage from '@/images/wellness/05-in-room-treatments.webp';
import stay from '@/images/wellness/06-stay.webp';

export const metadata = {
    title: 'Wellness | NAGI Osaka',
    description: 'Enjoy shared Japanese baths, a guided tea ritual and in-room treatments at NAGI in Kitahama, Osaka.',
};

const treatments = [
    {
        name: 'Japanese shiatsu', minutes: shiatsu.minutes, price: `¥${shiatsu.price.toLocaleString('en-GB')}`,
        description: 'Firm, rhythmic pressure through light clothing, with extra time for the shoulders and lower back. No oil is used.',
    },
    {
        name: 'Aromatherapy massage', minutes: 90, price: '¥21,000',
        description: 'Choose a scented or unscented oil for a full-body massage with long, flowing strokes and light to medium pressure.',
    },
    {
        name: 'Head & scalp ritual', minutes: 30, price: '¥8,000',
        description: 'Gentle fingertip circles across the scalp and temples, followed by slow pressure at the base of the neck.',
    },
    {
        name: 'Foot & lower leg massage', minutes: 45, price: '¥10,000',
        description: 'A warm towel wrap followed by a massage of the calves, arches and soles.',
    },
];

const questions = [
    ['How do I book a tea ritual or treatment?', 'You can add a tea ritual or shiatsu treatment when you book your room. For other treatments or to arrange a time, please contact reception.'],
    ['What should I bring to the baths?', 'Towels are provided at the baths.'],
    ['Can I change or cancel an experience?', `${experienceCancellation} Please contact reception for changes or cancellations.`],
    privateBathFAQ,
];

const heading = 'font-serif text-[clamp(2.5rem,4.6vw,4.75rem)] leading-[1.08] font-light';
const label = 'mb-5 text-eyebrow uppercase text-[#875f35] lg:mb-8';

export default function WellnessPage() {
    return (
        <main>
            <ScrollReveal />
            <section className="relative isolate grid min-h-[max(36rem,90svh)] items-end bg-night px-[6%] pb-44 text-paper md:min-h-[max(32rem,59vw)] md:items-center md:px-[6.6%] md:pb-0">
                <div className="absolute inset-0 -z-10 md:left-[47.4%]">
                    <Image src={hero} alt="" fill preload sizes="(min-width: 768px) 53vw, 100vw" className="object-cover object-[center_66%]" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-black/40 md:from-black/5" />
                </div>
                <div>
                    <p className="hero-fade mb-6 text-eyebrow uppercase"><Message id="wellness" /></p>
                    <h1 className="hero-fade [--stagger:160ms] font-serif text-[clamp(3.2rem,14vw,5rem)] leading-none font-light md:text-[min(7.2vw,8rem)]">
                        <Message id="wellnessTitle" emphasisClass="block" />
                    </h1>
                </div>
                <a href="#explore" className="hero-fade [--stagger:340ms] absolute bottom-10 left-[6%] flex items-center gap-4 text-button md:left-[6.6%]">
                    <span aria-hidden="true" className="text-2xl">↓</span> <Message id="exploreWellness" />
                </a>
            </section>

            <section data-scroll-reveal="" id="explore" className="px-[6%] pt-14 pb-24 text-center lg:py-20 lg:pb-28">
                <span aria-hidden="true" className="text-4xl text-gold">凪</span>
                <h2 className="my-9 font-serif text-[clamp(2rem,4.6vw,4.75rem)] leading-[1.1] font-light">
                    When the wind falls still, <em className="block">so does the sea.</em>
                </h2>
                <p className="mx-auto max-w-[39rem] text-ash lg:text-base lg:leading-7">
                    In Japanese, nagi is the calm that settles over the sea when the wind dies down.
                    At NAGI, you might find it in the warmth of a bath, the sound of a tea whisk or the quiet of your room.
                </p>
            </section>

            <section id="baths" className="mx-auto max-w-400 pb-16 md:px-[6.4%]">
                <Image data-scroll-reveal="" src={bath} alt="Warm stone bath beside the garden" sizes="90vw" className="aspect-[1.65] w-full object-cover object-[center_73%] md:aspect-[2.45]" />
                <div data-scroll-reveal="" className="mt-9 grid gap-5 px-[6%] md:mt-16 md:grid-cols-[46%_1fr] md:px-0">
                    <div>
                        <p className={label}>01　/　Water</p>
                        <h2 className={heading}>Japanese <em>baths</em></h2>
                    </div>
                    <div>
                        <p className="text-ash">Our shared Japanese baths are open to all hotel guests, with separate facilities for men and women. Please wash at a seated shower before entering the warm stone bath.</p>
                        <div className="mt-8 border-t border-stone pt-5 text-sm lg:mt-12 lg:text-base">
                            <p>06:00–23:00　·　Included in your stay</p>
                            <p className="mt-2 text-ash">We provide towels. No booking is needed.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="tea" className="bg-night text-paper">
                <div className="mx-auto grid max-w-400 items-center gap-y-10 px-[6%] py-12 md:grid-cols-[40%_52%] md:justify-between md:py-16">
                    <div data-scroll-reveal="" className="relative aspect-[1.08] md:col-start-2 md:aspect-[0.94]">
                        <div className="absolute inset-0 bottom-[9%] right-[17%]">
                            <Image src={tea} alt="Matcha being whisked in a ceramic bowl" fill sizes="(min-width: 768px) 40vw, 75vw" className="object-cover object-[56%_center]" />
                        </div>
                        <div className="absolute right-0 bottom-0 h-[48%] w-[41%] border-t-8 border-l-8 border-night">
                            <Image src={matcha} alt="Matcha and wagashi beside a bamboo whisk" fill sizes="30vw" className="object-cover" />
                        </div>
                    </div>
                    <div data-scroll-reveal="" className="md:col-start-1 md:row-start-1 md:pl-[5%]">
                        <p className="mb-6 text-eyebrow uppercase text-gold">02　/　Tea</p>
                        <h2 className={heading}>Tea <em>ritual</em></h2>
                        <p className="mt-7 text-paper/80">Start with a seasonal sweet as your host prepares the first bowl of matcha. Then take the bamboo whisk and learn how to bring a fine foam to the surface.</p>
                        <div className="mt-10 border-t border-paper/40 pt-5 text-sm lg:mt-16 lg:text-base">
                            <p>{teaRitual.minutes} min　·　¥{teaRitual.price.toLocaleString('en-GB')} per guest　·　By appointment</p>
                            <p className="mt-2 text-paper/80">Meet in the tea room beside the courtyard.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="treatments" className="mx-auto grid max-w-400 gap-y-6 pb-14 md:grid-cols-[44%_49%] md:justify-between md:gap-y-16 md:py-24 md:pr-[6.4%]">
                <div data-scroll-reveal="" className="px-[6%] md:pr-0 md:pl-[15%]">
                    <p className={label}>03　/　Touch</p>
                    <h2 className={heading}>In-room <em>treatments</em></h2>
                </div>
                <p data-scroll-reveal="" className="px-[6%] text-ash md:px-0 md:pl-6">Your therapist brings a massage table and fresh linen to your room. Let them know how much pressure you prefer and which areas need attention.</p>
                <div data-scroll-reveal="" className="relative -order-1 mb-4 aspect-[1.45] md:order-none md:mb-0 md:aspect-auto">
                    <Image src={massage} alt="A therapist pouring massage oil into their hand" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
                </div>
                <div data-scroll-reveal="" className="px-[6%] md:px-0">
                    <div className="mt-12 mb-10 md:hidden">
                        <p className={label}>In your room</p>
                        <h3 className={heading}>Choose a <em>treatment.</em></h3>
                    </div>
                    <ul>
                        {treatments.map(item => (
                            <li key={item.name} className="border-t border-stone py-6 lg:py-8">
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                                    <h3 className="w-full font-serif text-[clamp(1.7rem,2.4vw,2.4rem)] leading-tight font-light lg:mr-auto lg:w-auto">{item.name}</h3>
                                    <span>{item.minutes} min</span>
                                    <span className="lg:min-w-20">{item.price}</span>
                                </div>
                                <p className="mt-3 text-ash lg:mt-5 lg:text-base lg:leading-relaxed">{item.description}</p>
                            </li>
                        ))}
                    </ul>
                    <p className="border-t border-stone pt-8 lg:text-base">Contact reception to arrange a time.</p>
                </div>
            </section>

            <section className="bg-night text-paper">
                <div className="mx-auto grid max-w-400 gap-10 px-[6%] py-16 md:grid-cols-[43%_1fr] md:py-24">
                    <h2 data-scroll-reveal="" className={heading}>Before your <em>visit.</em></h2>
                    <div>
                        {questions.map(([question, answer]) => (
                            <details data-scroll-reveal="" key={question} className="group border-t border-paper/30">
                                <summary className="flex cursor-pointer items-center justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                                    {question}<span aria-hidden="true" className="group-open:hidden">+</span>
                                    <span aria-hidden="true" className="hidden group-open:inline">−</span>
                                </summary>
                                <p className="pb-6 text-paper/80">{answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative isolate grid min-h-[max(21rem,35vw)] place-content-center justify-items-center gap-12 bg-night px-5 text-center text-paper">
                <Image src={stay} alt="" fill sizes="100vw" className="-z-10 object-cover object-[center_60%] brightness-50" />
                <h2 data-scroll-reveal="" className="font-serif text-heading font-light">A little longer <em className="block">in the quiet.</em></h2>
                <Link data-scroll-reveal="" href="/rooms" className="inline-flex items-center gap-6 border-b pb-1 text-button">
                    Explore rooms &amp; suites <ArrowUpRight className="size-4" />
                </Link>
            </section>
        </main>
    );
}
