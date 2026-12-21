'use client';

import { useLanguage } from '@/data/language';
import { en } from '@/i18n/en';
import Image from 'next/image';
import { useState } from 'react';
import mapImage from '@/images/location/map.webp';
import hall from '@/images/location/03-central-public-hall.webp';
import lanes from '@/images/location/04-kitahama-lanes.webp';
import park from '@/images/location/05-nakanoshima-park.webp';

const origins = ['kansaiAirport', 'itamiAirport', 'shinOsakaStation', 'osakaStation', 'station'] as const;

export function Directions() {
    const { messages: m } = useLanguage();
    const [origin, setOrigin] = useState<typeof origins[number]>(origins[0]);
    const steps = [];
    if (origin === 'kansaiAirport') {
        steps.push(
            [m[origin], m.airportTrain],
            [m.tengachaya, m.changeMetro],
        );
    } else if (origin !== 'station') {
        const url = 'https://www.google.com/maps/dir/?api=1&destination=Kitahama+Station+Osaka+Japan&travelmode=transit&origin=';
        steps.push([m[origin], <a key={origin} className="underline underline-offset-4" href={url + encodeURIComponent(en[origin] + ', Japan')}>{m.transitRoutes} ↗</a>]);
    }
    steps.push(
        [m.kitahamaStop, origin === 'station' ? m.startKitahama : m.exitKitahama],
        ['NAGI', m.approximateLocation],
    );

    return (
        <div className="mt-10 grid gap-y-14 md:grid-cols-[34%_1fr] md:gap-x-[13%]">
            <div className="hidden self-start border-t border-black/20 md:block">
                {origins.map(name => (
                    <button key={name} onClick={() => setOrigin(name)} aria-pressed={name === origin}
                        className="flex min-h-16 w-full cursor-pointer items-center justify-between border-b border-black/20 pr-2 text-ash aria-pressed:font-serif aria-pressed:text-2xl aria-pressed:italic">
                        {m[name]}{name === origin && <span aria-hidden="true">→</span>}
                    </button>
                ))}
            </div>
            <div className="relative md:hidden">
                <select aria-label={m.startingPoint} value={origin} onChange={event => setOrigin(origins[event.target.selectedIndex])}
                    className="w-full cursor-pointer appearance-none border-y border-black/20 bg-transparent py-5 text-lg">
                    {origins.map(name => <option key={name} value={name}>{(name.endsWith('Airport') ? m.fromAirport : m.fromStation).replace('{origin}', m[name])}</option>)}
                </select>
                <span aria-hidden="true" className="pointer-events-none absolute top-4 right-2 text-2xl">↓</span>
            </div>
            <ol aria-live="polite">
                {steps.map(([name, description], index) => (
                    <li key={String(name)} className="relative pl-9 pb-9 last:pb-0">
                        {index < steps.length - 1 && <span className={`absolute top-4 left-[7px] h-full w-[2px] ${index === steps.length - 2 ? 'bg-black/15' : index === 1 ? 'bg-[#875f35]' : 'bg-[#293c38]'}`} />}
                        <span className={`absolute top-2 left-0 size-4 rounded-full border-2 border-[#293c38] ${index === steps.length - 1 ? 'bg-[#293c38]' : 'bg-sand'}`} />
                        <h3 className="font-serif text-[1.7rem] leading-8 font-light lg:text-3xl">{name}</h3>
                        <p className="mt-2 text-sm text-ash lg:text-base">{description}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}

const places = [
    { name: 'publicHall', position: 'left-[25%] top-[32%]', image: hall, description: 'publicHallText' },
    { name: 'kitahamaLanes', position: 'left-[53%] top-[79%]', image: lanes, description: 'kitahamaLanesText' },
    { name: 'nakanoshimaPark', position: 'left-[82%] top-[26%]', image: park, description: 'nakanoshimaParkText' },
] as const;

export function Guide() {
    const { messages: m } = useLanguage();
    const [active, setActive] = useState<number | null>(0);

    return (
        <div className="mt-12 grid gap-y-9 md:grid-cols-[59%_1fr] md:gap-x-[4.5%] lg:mt-20">
            <figure id="map" className="scroll-mt-20">
                <div className="relative aspect-[1.44]">
                    <Image src={mapImage} alt={m.mapAlt} fill sizes="(min-width:768px) 52vw, 88vw" className="object-cover" />
                    {places.map(({ name, position }, i) => (
                        <button key={name} aria-label={m[name]} aria-pressed={active === i} onClick={() => setActive(i)}
                            className={`absolute ${position} size-[clamp(2rem,4vw,3.5rem)] -translate-1/2 rounded-full border border-[#293c38] bg-paper text-sm text-[#293c38] aria-pressed:bg-[#293c38] aria-pressed:text-paper aria-pressed:ring-4 aria-pressed:ring-paper lg:text-lg`}>
                            0{i + 1}
                        </button>
                    ))}
                </div>
                <figcaption className="mt-5 text-xs text-paper/80 lg:text-sm">
                    {m.mapCaption}
                    <span className="mt-3 hidden md:block">{m.choosePlace}</span>
                </figcaption>
            </figure>
            <div>
                {places.map(({ name, image, description }, i) => (
                    <div key={name} className="border-t border-paper/30">
                        <h3>
                            <button onClick={() => setActive(active === i ? null : i)} aria-expanded={active === i}
                                className="flex w-full items-center gap-4 py-5 text-left text-gold lg:gap-7">
                                <span className="text-xs">0{i + 1}</span>
                                <span className={`font-serif text-[clamp(1.5rem,2.5vw,2.4rem)] leading-tight font-light text-paper ${active === i ? 'italic' : ''}`}>{m[name]}</span>
                                <span aria-hidden="true" className="ml-auto pr-2">{active === i ? '−' : '+'}</span>
                            </button>
                        </h3>
                        {active === i && (
                            <div className="pb-7 md:pl-8 lg:pl-11">
                                <Image src={image} alt="" sizes="(min-width:768px) 32vw, 88vw" className="aspect-[2.4] w-full object-cover" />
                                <p className="mt-4 text-sm leading-relaxed text-paper/80 lg:text-base">{m[description]}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
