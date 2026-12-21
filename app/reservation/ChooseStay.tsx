import { useRoomCopy } from '@/i18n/useRoomCopy';
import { Message } from '@/i18n/Message';
import { useLanguage } from '@/data/language';
import { BookingPolicyButton } from '@/components/ui/BookingPolicyDialog';
import Image from 'next/image';
import { useState } from 'react';
import { BookingCalendar } from '@/components/sections/BookingCalendar';
import { rooms } from '@/data/rooms';
import { base, quote, shift, type Stay } from './stay';

type Props = { stay: Stay; update: (patch: Partial<Stay>) => void; reset: () => void };

export function ChooseStay({ stay: s, update, reset }: Props) {
    const catalog = useLanguage();
    const { messages: m, date, count, yen } = catalog;
    const { rooms: localRooms } = useRoomCopy();
    const selected = localRooms.find(room => room.number === s.room.number) ?? s.room;
    const [calendar, open] = useState<'arrival' | 'departure' | null>(null);
    const { nights, rates, subtotal } = quote(s, catalog);
    const fits = (room: Stay['room']) => room.guests * s.quantity >= s.guests;
    const field = 'flex flex-col gap-2 text-base lg:border-r lg:border-stone lg:pr-8 lg:text-xl';
    const row = 'flex cursor-pointer items-center gap-3 border-b border-stone px-3 py-3 has-checked:bg-sand has-disabled:cursor-default has-disabled:text-ash';
    return <>
        <div className="grid grid-cols-2 items-center gap-6 bg-sand px-[4%] py-6 lg:grid-cols-[repeat(4,1fr)_auto] lg:gap-9">
            {(['arrival','departure'] as const).map(key =>
                <button key={key} type="button" className={field} onClick={() => open(key)} aria-haspopup="dialog">
                    <span className="text-eyebrow uppercase text-ash">{key === 'arrival' ? m.checkIn : m.checkOut}</span>
                    <span className="flex w-full justify-between">{date(s[key])}<span aria-hidden>⌄</span></span>
                </button>
            )}
            {calendar && <BookingCalendar field={calendar} today={s.today} value={s[calendar]}
                min={calendar === 'arrival' ? s.today : shift(s.arrival, 1)} onClose={() => open(null)}
                onSelect={value => {
                    update(calendar === 'arrival' ? { arrival: value, departure: value >= s.departure ? shift(value, 1) : s.departure } : { departure: value });
                }} />}
            {(['guests','quantity'] as const).map(key =>
                <label key={key} className={field}>
                    <span className="text-eyebrow uppercase text-ash">{key === 'guests' ? m.guests : m.rooms}</span>
                    <select value={s[key]} onChange={event => {
                        const guests = key === 'guests' ? +event.target.value : s.guests;
                        const quantity = Math.min(guests, key === 'quantity' ? +event.target.value : s.quantity);
                        update({ guests, quantity, room: guests > quantity * s.room.guests ? rooms[3] : s.room });
                    }}>
                        {[1,2,3,4].filter(n => key === 'guests' || n <= s.guests).map(n =>
                            <option key={n} value={n}>{count(n, key === 'guests' ? 'adult' : 'room')}</option>)}
                    </select>
                </label>
            )}
            <button type="button" className="justify-self-start border-b text-sm lg:mx-8" onClick={reset}>{m.resetStay}</button>
        </div>
        <div className="grid lg:min-h-[calc(100svh-11.75rem)] lg:grid-cols-[45.5%_1fr]">
            <section className="relative isolate flex min-h-80 flex-col justify-end bg-night p-[7%] text-paper lg:pb-16">
                <Image src={s.room.photo} alt="" fill sizes="(min-width:1024px) 46vw, 100vw" className="-z-20 object-cover" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 to-transparent to-65%" />
                <p className="text-eyebrow uppercase">{s.room.number}　 /　 {selected.view}</p>
                <h2 className="my-6 font-serif text-5xl font-light lg:text-[5vw]">{s.room.name}</h2>
                <p className="text-sm lg:text-base">{s.room.area} m²　 /　 {selected.bedding}　 /　 {m.upToGuests.replace('{count}', String(s.room.guests))}</p>
            </section>
            <section className="flex flex-col justify-center px-[6%] py-9 lg:px-[8%]">
                <h1 className="hero-fade mb-6 font-serif text-4xl font-light lg:text-[4vw]"><Message id="chooseRoom" /><span className="float-right mt-4 text-eyebrow font-sans">01　/　04</span></h1>
                <fieldset className="border-t border-stone" aria-label={m.roomType}>
                    {rooms.map(room => <label key={room.number} className={row}>
                        <input type="radio" name="room" className="size-4 shrink-0" disabled={!fits(room)} checked={room === s.room} onChange={() => update({room})} />
                        <span className="font-serif text-2xl leading-tight font-light xl:text-3xl">{room.name}</span>
                        <span className="ml-auto text-right text-xs xl:text-sm">{fits(room) ? m.fromNight.replace('{price}', yen(base(room)*.9)) : m.maxPerRoom.replace('{count}', String(room.guests))}</span>
                    </label>)}
                </fieldset>
                <h2 className="my-6 font-serif text-4xl font-light lg:text-[3vw]"><Message id="chooseRate" /></h2>
                <fieldset className="border-t border-stone" aria-label={m.roomRate}>
                    {rates.map(({name, note, condition, section, price}, rate) => <div key={rate} className={row + ' relative min-h-[84px] text-sm lg:text-base'}>
                        <input type="radio" id={`rate-${rate}`} name="rate" className="size-4 shrink-0" checked={s.rate === rate} onChange={() => update({rate})} />
                        <span>
                            <label htmlFor={`rate-${rate}`} className="cursor-pointer after:absolute after:inset-0">{name}</label>
                            <small className="mt-1 block text-ash">{note} ·{' '}
                                <BookingPolicyButton section={section} className="relative underline underline-offset-4">
                                    {condition}
                                </BookingPolicyButton>
                            </small>
                        </span>
                        <span className="ml-auto shrink-0 text-xs lg:text-sm">{m.nightlyRate.replace('{price}', yen(price))}<small className="mt-1 block text-ash">{m.rateTotal.replace('{price}', yen(price*nights))}</small></span>
                    </div>)}
                </fieldset>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <div><p className="text-sm text-ash">{count(nights,'night')}　·　<Message id="taxes" /></p>
                        <p aria-live="polite" className="mt-2 font-serif text-4xl font-light">{yen(subtotal)}</p></div>
                    <button className="primary lg:max-w-66">{m.continueExtras}</button>
                </div>
            </section>
        </div>
    </>;
}
