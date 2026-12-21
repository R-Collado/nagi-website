import { Message } from '@/i18n/Message';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { VenueImage } from './VenueImage';
import { VenueHero } from './VenueHero';
import { DiningMenu } from '@/components/ui/DiningMenu';
import { venues } from '@/data/dining';
import diningRoom from '@/images/dining/sumi/01-dining-room.webp';
import takoyaki from '@/images/dining/sumi/03-takoyaki.webp';
import grill from '@/images/dining/sumi/04-charcoal-grill.webp';
import counter from '@/images/dining/yu/01-counter.webp';
import strongPassion from '@/images/dining/yu/03-strong-passion.webp';
import negroni from '@/images/dining/yu/04-negroni.webp';

export const metadata = {
    title: 'Dining & bar | NAGI Osaka',
    description: 'Explore Sumi, our courtyard restaurant, and Yū, our Japanese whisky and cocktail bar in Kitahama, Osaka.',
};

const dining = [
    {
        ...venues[0], hero: diningRoom, main: grill, detail: takoyaki,
        title: 'sumiHeading',
        alt: 'sumiGrillAlt', detailAlt: 'sumiDetailAlt',
        copy: 'sumiText',
    },
    {
        ...venues[1], hero: counter, main: strongPassion, detail: negroni,
        title: 'yuHeading',
        alt: 'yuCocktailAlt', detailAlt: 'yuDetailAlt',
        copy: 'yuText',
    },
] as const;

export default function DiningPage() {
    return (
        <main className="bg-night text-paper">
            <ScrollReveal />
            <h1 className="sr-only"><Message id="diningTitle" /></h1>
            <div className="relative grid pt-20 md:grid-cols-2 md:pt-0">
                {dining.map(venue => (
                    <VenueHero key={venue.id} photo={venue.hero}>
                        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/10 to-black/35" />
                        <a href={`#${venue.id}`} className="self-start after:absolute after:inset-0">
                            <p className="hero-fade text-eyebrow uppercase"><Message id={venue.type} /></p>
                            <h2 className="hero-fade [--stagger:160ms] mt-2 font-serif text-[clamp(4rem,10vw,11rem)] leading-none font-light">{venue.name}</h2>
                        </a>
                        <div className="hero-fade [--stagger:340ms] mt-4 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs sm:text-sm">
                                {venue.hours.map(({ label, time }, index) => (
                                    <span key={label}>
                                        {index > 0 && <span aria-hidden="true">　/　</span>}
                                        <span className="sr-only"><Message id={label} /> </span>{time}
                                    </span>
                                ))}
                            </span>
                            <DiningMenu venue={venue.id} />
                        </div>
                    </VenueHero>
                ))}
                <span aria-hidden="true" className="absolute top-1/2 left-1/2 z-10 hidden size-[6vw] cursor-default select-none -translate-1/2 place-items-center rounded-full bg-cream text-[2vw] text-taupe md:grid">凪</span>
            </div>

            {dining.map(venue => {
                const bar = venue.id === 'yu';
                return (
                    <section id={venue.id} key={venue.id} className={bar ? 'bg-night text-paper' : 'bg-cream text-ink'}>
                        <div className={`mx-auto grid max-w-450 gap-y-7 px-[6%] py-14 md:items-center md:px-[6.5%] md:py-[6.5vw] ${bar ? 'md:grid-cols-[45fr_55fr]' : 'md:grid-cols-[55fr_45fr]'}`}>
                            <div data-scroll-reveal="" className={`md:row-start-1 md:self-end ${bar ? 'md:col-start-1 md:pl-[7%]' : 'md:col-start-2 md:pl-[15%]'}`}>
                                <p className="text-eyebrow uppercase">{venue.name}　/　<Message id={venue.type} /></p>
                                <h2 className="mt-5 font-serif text-heading font-light md:text-[4.5vw] xl:text-7xl"><Message id={venue.title} /></h2>
                            </div>
                            <div data-scroll-reveal="" className={`relative aspect-[5/3] md:row-span-2 md:row-start-1 md:aspect-square ${bar ? 'md:col-start-2 md:w-[95%] md:justify-self-end' : 'md:col-start-1 md:w-[95%]'}`}>
                                <div className={`absolute inset-0 md:bottom-[10%] ${bar ? 'md:left-[15%]' : 'md:right-[15%]'}`}>
                                    <VenueImage src={venue.main} alt={venue.alt} fill sizes="(min-width: 768px) 42vw, 90vw"
                                        className="object-cover" />
                                </div>
                                <div className={`absolute bottom-0 hidden h-[48%] w-[43%] border-[0.8vw] md:block ${bar ? 'left-0 border-night' : 'right-0 border-cream'}`}>
                                    <VenueImage src={venue.detail} alt={venue.detailAlt} fill sizes="20vw" className={bar ? 'object-cover object-[68%_center]' : 'object-cover'} />
                                </div>
                            </div>
                            <div data-scroll-reveal="" className={`md:row-start-2 md:self-start ${bar ? 'md:col-start-1 md:pl-[7%]' : 'md:col-start-2 md:pl-[15%]'}`}>
                                <p className="max-w-[38ch] opacity-85"><Message id={venue.copy} /></p>
                                <dl className="mt-8 mb-10 max-w-md text-sm lg:text-base">
                                    {venue.hours.map(({ label, time }) => (
                                        <div key={label} className="flex justify-between border-t border-stone/50 py-4">
                                            <dt><Message id={label} /></dt><dd>{time}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <DiningMenu venue={venue.id} />
                            </div>
                        </div>
                    </section>
                );
            })}
        </main>
    );
}
