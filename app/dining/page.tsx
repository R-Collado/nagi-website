import Image from 'next/image';
import { DiningMenu } from '@/components/ui/DiningMenu';
import { venues } from '@/data/dining';
import diningRoom from '@/images/dining/sumi/01-dining-room.webp';
import takoyaki from '@/images/dining/sumi/03-takoyaki.webp';
import grill from '@/images/dining/sumi/04-charcoal-grill.webp';
import counter from '@/images/dining/yu/01-counter.webp';
import strongPassion from '@/images/dining/yu/03-strong-passion.webp';
import negroni from '@/images/dining/yu/04-negroni.webp';

export const metadata = {
    title: 'Dining & Bar | NAGI Osaka',
    description: 'Explore Sumi, our courtyard restaurant, and Yū, our Japanese whisky and cocktail bar in Kitahama, Osaka.',
};

const dining = [
    {
        ...venues[0], hero: diningRoom, main: grill, detail: takoyaki,
        title: 'By the', emphasis: 'courtyard.',
        alt: 'Steak and spring onions cooking over charcoal at Sumi',
        copy: 'Pull up a chair by the maple. At Sumi, the day’s catch and vegetables in season are cooked over charcoal and brought straight to the table.',
    },
    {
        ...venues[1], hero: counter, main: strongPassion, detail: negroni,
        title: 'At the', emphasis: 'counter.',
        alt: 'A Strong Passion cocktail beside a lamp at Yū',
        copy: 'Take a seat at the walnut counter. Choose a Japanese whisky or ask the bartender for a cocktail made with what’s in season.',
    },
];

export default function DiningPage() {
    return (
        <main className="bg-night text-paper">
            <h1 className="sr-only">Dining &amp; Bar</h1>
            <div className="relative grid pt-20 md:grid-cols-2 md:pt-0">
                {dining.map(venue => (
                    <section key={venue.id} className="relative isolate flex min-h-[max(19rem,88vw)] flex-col justify-end px-[6%] pb-10 md:min-h-[max(34rem,61vw)] md:px-[9%] md:pb-[9%]">
                        <Image src={venue.hero} alt="" fill preload sizes="(min-width: 768px) 50vw, 100vw"
                            className="absolute -z-20 object-cover object-center" />
                        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/10 to-black/35" />
                        <a href={`#${venue.id}`} className="self-start after:absolute after:inset-0">
                            <p className="text-eyebrow uppercase">{venue.type}</p>
                            <h2 className="mt-2 font-serif text-[clamp(4rem,10vw,11rem)] leading-none font-light">{venue.name}</h2>
                        </a>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs sm:text-sm">{venue.hours.map(hour => hour.time).join('　/　')}</span>
                            <DiningMenu venue={venue.id} />
                        </div>
                    </section>
                ))}
                <span aria-hidden="true" className="absolute top-1/2 left-1/2 z-10 hidden size-[6vw] cursor-default select-none -translate-1/2 place-items-center rounded-full bg-cream text-[2vw] text-taupe md:grid">凪</span>
            </div>

            {dining.map(venue => {
                const bar = venue.id === 'yu';
                return (
                    <section id={venue.id} key={venue.id} className={bar ? 'bg-night text-paper' : 'bg-cream text-ink'}>
                        <div className={`mx-auto grid max-w-450 gap-y-7 px-[6%] py-14 md:items-center md:px-[6.5%] md:py-[6.5vw] ${bar ? 'md:grid-cols-[45fr_55fr]' : 'md:grid-cols-[55fr_45fr]'}`}>
                            <div className={`md:row-start-1 md:self-end ${bar ? 'md:col-start-1 md:pl-[7%]' : 'md:col-start-2 md:pl-[15%]'}`}>
                                <p className="text-eyebrow uppercase">{venue.name}　/　{venue.type}</p>
                                <h2 className="mt-5 font-serif text-heading font-light md:text-[4.5vw] xl:text-7xl">{venue.title} <em>{venue.emphasis}</em></h2>
                            </div>
                            <div className={`relative aspect-[5/3] md:row-span-2 md:row-start-1 md:aspect-square ${bar ? 'md:col-start-2 md:w-[95%] md:justify-self-end' : 'md:col-start-1 md:w-[95%]'}`}>
                                <div className={`absolute inset-0 md:bottom-[10%] ${bar ? 'md:left-[15%]' : 'md:right-[15%]'}`}>
                                    <Image src={venue.main} alt={venue.alt} fill sizes="(min-width: 768px) 42vw, 90vw"
                                        className="object-cover" />
                                </div>
                                <div className={`absolute bottom-0 hidden h-[48%] w-[43%] border-[0.8vw] md:block ${bar ? 'left-0 border-night' : 'right-0 border-cream'}`}>
                                    <Image src={venue.detail} alt="" fill sizes="20vw" className={bar ? 'object-cover object-[68%_center]' : 'object-cover'} />
                                </div>
                            </div>
                            <div className={`md:row-start-2 md:self-start ${bar ? 'md:col-start-1 md:pl-[7%]' : 'md:col-start-2 md:pl-[15%]'}`}>
                                <p className="max-w-[38ch] opacity-85">{venue.copy}</p>
                                <dl className="mt-8 mb-10 max-w-md text-sm lg:text-base">
                                    {venue.hours.map(({ label, time }) => (
                                        <div key={label} className="flex justify-between border-t border-stone/50 py-4">
                                            <dt>{label}</dt><dd>{time}</dd>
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
