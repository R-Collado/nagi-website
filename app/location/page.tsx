import { locationNote } from '@/data/hotel';
import { Message } from '@/i18n/Message';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import Link from 'next/link';
import Image from 'next/image';
import { TaxiCard } from '@/components/ui/TaxiCard';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import river from '@/images/location/01-kitahama-river.webp';
import entrance from '@/images/location/02-arrival.webp';
import exterior from '@/images/location/06-hotel-dusk.webp';
import { Directions, Guide } from './LocationGuide';

export const metadata = {
    title: 'Location & access | NAGI Osaka',
    description: 'Explore Kitahama and the riverside paths of Nakanoshima near NAGI, a fictional hotel in Osaka.',
};

const heading = 'mt-6 font-serif text-[clamp(2.6rem,4.9vw,5rem)] leading-[1.1] font-light';
const action = 'inline-flex items-center gap-4 border-b pb-1 text-sm lg:text-base';

export default function LocationPage() {
    return (
        <main>
            <ScrollReveal />
            <section className="relative isolate flex min-h-[max(36rem,89svh)] flex-col justify-end bg-night px-[6.4%] pt-32 pb-12 text-paper md:min-h-[max(32rem,55vw)]">
                <Image src={river} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-[42%_center]" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/30 to-black/55" />
                <p className="hero-fade text-eyebrow uppercase"><Message id="locationLabel" /></p>
                <h1 className="hero-fade [--stagger:160ms] mt-7 font-serif text-[clamp(3rem,13.4vw,5rem)] leading-none font-light md:text-[min(7.2vw,8rem)]">
                    <Message id="locationTitle" emphasisClass="block" />
                </h1>
                <div className="hero-fade [--stagger:340ms] mt-24 flex items-center justify-between">
                    <a href="#hotel" className="flex items-center gap-4 text-button">
                        <span aria-hidden="true" className="text-2xl">↓</span> <Message id="findHotel" />
                    </a>
                    <span className="hidden text-eyebrow uppercase md:block">Kitahama　 /　 Osaka</span>
                </div>
            </section>

            <section id="hotel" className="mx-auto grid w-[87.2%] max-w-350 gap-y-8 py-14 md:grid-cols-[52%_41%] md:py-[5vw]">
                <div data-scroll-reveal="" className="self-end">
                    <p className="text-eyebrow uppercase text-[#875f35]">The hotel</p>
                    <h2 className={heading}>Finding <em>NAGI.</em></h2>
                </div>
                <Image data-scroll-reveal="" src={entrance} alt="The sunlit entrance to NAGI in Kitahama"
                    sizes="(min-width: 768px) 36vw, 88vw"
                    className="aspect-[1.7] w-full object-cover md:col-start-2 md:row-span-2 md:row-start-1 md:aspect-[.93] md:self-center" />
                <div data-scroll-reveal="" className="text-base">
                    <address className="not-italic">
                        <p className="lg:text-lg">Kitahama, Chuo-ku, Osaka, Japan</p>
                        <p lang="ja" className="mt-3 font-serif tracking-widest text-ash">大阪市中央区北浜</p>
                    </address>
                    <p className="mt-8 text-sm text-ash lg:text-base">Nearest station　·　Kitahama (K14)</p>
                    <div className="mt-9 flex gap-x-[16%]">
                        <a href="#map" className={action}>View map <ArrowUpRight className="size-4" /></a>
                        <TaxiCard className={action} />
                    </div>
                    <p className="mt-6 text-xs text-ash">{locationNote}</p>
                </div>
            </section>

            <section id="directions" className="bg-sand px-[6.4%] py-16 lg:py-24">
                <div data-scroll-reveal="" className="mx-auto max-w-350">
                    <p className="text-eyebrow uppercase text-[#875f35]">Directions</p>
                    <h2 className={heading}>Getting <em>here.</em></h2>
                    <Directions />
                </div>
            </section>

            <section id="guide" className="bg-[#293c38] px-[6.4%] py-16 text-paper lg:py-24">
                <div data-scroll-reveal="" className="mx-auto max-w-350">
                    <p className="text-eyebrow uppercase text-gold">The concierge’s guide</p>
                    <h2 className={heading}>Osaka, at your <em className="block md:inline">own pace.</em></h2>
                    <Guide />
                </div>
            </section>

            <section className="relative isolate grid min-h-[max(23rem,41vw)] place-content-center justify-items-center gap-12 bg-night px-5 text-center text-paper">
                <Image src={exterior} alt="" fill sizes="100vw" className="-z-10 object-cover brightness-55" />
                <h2 data-scroll-reveal="" className="font-serif text-[clamp(2rem,4.9vw,5rem)] leading-tight font-light">
                    At the end of the day, <em className="block">come home.</em>
                </h2>
                <Link data-scroll-reveal="" href="/reservation" className={action}>Book a stay <ArrowUpRight className="size-4" /></Link>
            </section>
        </main>
    );
}
