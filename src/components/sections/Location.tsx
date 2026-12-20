import { Message } from '@/i18n/Message';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import entrance from '@/images/location/02-arrival.webp';
import map from '@/images/location/map.webp';

const linkStyle = 'inline-flex items-center gap-2 border-b pb-1 text-sm sm:gap-4';

export function Location() {
    return (
        <section id="location" aria-labelledby="location-title" className="bg-cream py-14 lg:py-[8vw]">
            <div className="mx-auto grid max-w-300 gap-y-8 px-5 text-center sm:px-12 lg:w-[87%] lg:grid-cols-[1.17fr_1fr] lg:gap-x-[9%] lg:px-0 lg:text-left xl:w-4/5">
                <div className="flex flex-col justify-between gap-8">
                    <div data-scroll-reveal="">
                        <p className="text-eyebrow uppercase text-ash"><Message id="locationLabel" /></p>
                        <h2 id="location-title" className="mt-5 font-serif text-heading font-light">
                            A different side{' '}
                            <span className="block sm:inline lg:block">of <em>Osaka.</em></span>
                        </h2>
                    </div>

                    <Image
                        data-scroll-reveal=""
                        src={map}
                        alt="Illustrated map showing NAGI southeast of Kitahama Station, south of the Tosabori River"
                        sizes="(min-width: 1500px) 590px, (min-width: 1024px) 43vw, 95vw"
                        className="w-full"
                    />

                    <div data-scroll-reveal="">
                        <p className="mb-4 hidden text-eyebrow uppercase text-ash lg:block"><Message id="byTrain" /></p>
                        <h3 className="font-serif text-title font-light">Kitahama Station</h3>
                        <p className="mt-3 text-sm text-ash">Sakaisuji Line　·　Keihan Main Line</p>
                    </div>
                </div>

                <div data-scroll-reveal="" className="relative hidden lg:block lg:aspect-[3/4] lg:w-full lg:self-stretch">
                    <Image
                        src={entrance}
                        alt="The sunlit entrance to NAGI in Kitahama"
                        fill
                        sizes="(min-width: 1500px) 500px, 37vw"
                        className="object-cover"
                    />
                </div>

                <div data-scroll-reveal="" className="flex flex-wrap justify-center gap-x-6 gap-y-4 sm:gap-x-20 lg:col-span-2 lg:grid lg:grid-cols-subgrid lg:justify-items-start lg:gap-x-[9%]">
                    <a
                        href="https://www.google.com/maps/dir/?api=1&destination=Kitahama+Station+Osaka+Japan"
                        className={`${linkStyle} hover:text-taupe`}
                    >
                        <span aria-hidden="true"><Message id="getDirections" /></span>
                        <span className="sr-only"><Message id="directionsLabel" /></span>
                        <ArrowUpRight className="size-4" />
                    </a>
                    <Link href="/location#guide" className={linkStyle}>
                        <Message id="exploreKitahama" /> <ArrowUpRight className="size-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
