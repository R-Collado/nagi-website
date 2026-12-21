import { shiatsu } from '@/data/hotel';
import { Message } from '@/i18n/Message';
import { LocalisedImage } from '@/i18n/LocalisedImage';
import { TeaTerms, TreatmentRate } from './ServiceRates';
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
    { name: 'shiatsu', ...shiatsu, description: 'shiatsuDescription' },
    { name: 'aromatherapy', minutes: 90, price: 21000, description: 'aromatherapyDescription' },
    { name: 'scalp', minutes: 30, price: 8000, description: 'scalpDescription' },
    { name: 'footMassage', minutes: 45, price: 10000, description: 'footDescription' },
] as const;

const questions = [
    ['experienceQuestion', 'experienceAnswer'],
    ['towelsQuestion', 'towelsAnswer'],
    ['experienceChange', 'policy_experiencesText'],
    ['bathQuestion', 'bathAnswer'],
] as const;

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
                    <Message id="calmHeading" emphasisClass="block" />
                </h2>
                <p className="mx-auto max-w-[39rem] text-ash lg:text-base lg:leading-7">
                    <Message id="calmIntro" />
                </p>
            </section>

            <section id="baths" className="mx-auto max-w-400 pb-16 md:px-[6.4%]">
                <LocalisedImage data-scroll-reveal="" src={bath} alt="stoneBathAlt" sizes="90vw" className="aspect-[1.65] w-full object-cover object-[center_73%] md:aspect-[2.45]" />
                <div data-scroll-reveal="" className="mt-9 grid gap-5 px-[6%] md:mt-16 md:grid-cols-[46%_1fr] md:px-0">
                    <div>
                        <p className={label}>01　/　<Message id="waterLabel" /></p>
                        <h2 className={heading}><Message id="bathsHeading" /></h2>
                    </div>
                    <div>
                        <p className="text-ash"><Message id="bathInstructions" /></p>
                        <div className="mt-8 border-t border-stone pt-5 text-sm lg:mt-12 lg:text-base">
                            <p>06:00–23:00　·　<Message id="bathIncluded" /></p>
                            <p className="mt-2 text-ash"><Message id="bathNotes" /></p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="tea" className="bg-night text-paper">
                <div className="mx-auto grid max-w-400 items-center gap-y-10 px-[6%] py-12 md:grid-cols-[40%_52%] md:justify-between md:py-16">
                    <div data-scroll-reveal="" className="relative aspect-[1.08] md:col-start-2 md:aspect-[0.94]">
                        <div className="absolute inset-0 bottom-[9%] right-[17%]">
                            <LocalisedImage src={tea} alt="teaAlt" fill sizes="(min-width: 768px) 40vw, 75vw" className="object-cover object-[56%_center]" />
                        </div>
                        <div className="absolute right-0 bottom-0 h-[48%] w-[41%] border-t-8 border-l-8 border-night">
                            <LocalisedImage src={matcha} alt="matchaAlt" fill sizes="30vw" className="object-cover" />
                        </div>
                    </div>
                    <div data-scroll-reveal="" className="md:col-start-1 md:row-start-1 md:pl-[5%]">
                        <p className="mb-6 text-eyebrow uppercase text-gold">02　/　<Message id="teaLabel" /></p>
                        <h2 className={heading}><Message id="teaHeading" /></h2>
                        <p className="mt-7 text-paper/80"><Message id="teaDescription" /></p>
                        <div className="mt-10 border-t border-paper/40 pt-5 text-sm lg:mt-16 lg:text-base">
                            <p><TeaTerms /></p>
                            <p className="mt-2 text-paper/80"><Message id="teaMeeting" /></p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="treatments" className="mx-auto grid max-w-400 gap-y-6 pb-14 md:grid-cols-[44%_49%] md:justify-between md:gap-y-16 md:py-24 md:pr-[6.4%]">
                <div data-scroll-reveal="" className="px-[6%] md:pr-0 md:pl-[15%]">
                    <p className={label}>03　/　<Message id="touchLabel" /></p>
                    <h2 className={heading}><Message id="treatmentsHeading" /></h2>
                </div>
                <p data-scroll-reveal="" className="px-[6%] text-ash md:px-0 md:pl-6"><Message id="treatmentsIntro" /></p>
                <div data-scroll-reveal="" className="relative -order-1 mb-4 aspect-[1.45] md:order-none md:mb-0 md:aspect-auto">
                    <LocalisedImage src={massage} alt="treatmentsAlt" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
                </div>
                <div data-scroll-reveal="" className="px-[6%] md:px-0">
                    <div className="mt-12 mb-10 md:hidden">
                        <p className={label}><Message id="inRoom" /></p>
                        <h3 className={heading}><Message id="chooseTreatment" /></h3>
                    </div>
                    <ul>
                        {treatments.map(item => (
                            <li key={item.name} className="border-t border-stone py-6 lg:py-8">
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                                    <h3 className="w-full font-serif text-[clamp(1.7rem,2.4vw,2.4rem)] leading-tight font-light lg:mr-auto lg:w-auto"><Message id={item.name} /></h3>
                                    <TreatmentRate minutes={item.minutes} price={item.price} />
                                </div>
                                <p className="mt-3 text-ash lg:mt-5 lg:text-base lg:leading-relaxed"><Message id={item.description} /></p>
                            </li>
                        ))}
                    </ul>
                    <p className="border-t border-stone pt-8 lg:text-base"><Message id="arrangeTime" /></p>
                </div>
            </section>

            <section className="bg-night text-paper">
                <div className="mx-auto grid max-w-400 gap-10 px-[6%] py-16 md:grid-cols-[43%_1fr] md:py-24">
                    <h2 data-scroll-reveal="" className={heading}><Message id="beforeVisit" /></h2>
                    <div>
                        {questions.map(([question, answer]) => (
                            <details data-scroll-reveal="" key={question} className="group border-t border-paper/30">
                                <summary className="flex cursor-pointer items-center justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                                    <Message id={question} /><span aria-hidden="true" className="group-open:hidden">+</span>
                                    <span aria-hidden="true" className="hidden group-open:inline">−</span>
                                </summary>
                                <p className="pb-6 text-paper/80"><Message id={answer} /></p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative isolate grid min-h-[max(21rem,35vw)] place-content-center justify-items-center gap-12 bg-night px-5 text-center text-paper">
                <Image src={stay} alt="" fill sizes="100vw" className="-z-10 object-cover object-[center_60%] brightness-50" />
                <h2 data-scroll-reveal="" className="font-serif text-heading font-light"><Message id="quietHeading" emphasisClass="block" /></h2>
                <Link data-scroll-reveal="" href="/rooms" className="inline-flex items-center gap-6 border-b pb-1 text-button">
                    <Message id="roomsLink" /> <ArrowUpRight className="size-4" />
                </Link>
            </section>
        </main>
    );
}
