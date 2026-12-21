'use client';

import { checkInHour } from '@/data/hotel';
import { Message } from '@/i18n/Message';
import { useLanguage } from '@/data/language';
import { BookingPolicyButton } from '@/components/ui/BookingPolicyDialog';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { rooms } from '@/data/rooms';
import { rememberRoom, selectedRoomIndex } from '@/data/roomSelection';
import { Logo } from '@/components/layout/Logo';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import courtyard from '@/images/booking/courtyard.webp';
import entrance from '@/images/location/02-arrival.webp';
import { ChooseStay } from './ChooseStay';
import { initialStay, quote, type Stay } from './stay';
import './reservation.css';

const title = 'hero-fade font-serif text-[clamp(2.5rem,5vw,5rem)] font-light leading-tight';
const line = 'flex items-center justify-between gap-4';
const fields = [
    ['firstName','given-name','text'], ['lastName','family-name','text'],
    ['email','email','email'], ['telephone','tel','tel'], ['country','country-name','text'],
] as const;

function Progress({ step }: { step: number }) {
    const { messages: m } = useLanguage();
    const steps = [m.yourStay, m.extras, m.details, m.confirmation];
    return <header className="flex h-17 items-center justify-between border-b border-stone px-[4%] text-sm lg:h-22">
        <Logo />
        <ol className="hidden items-center lg:flex">
            {steps.map((name,i) => <li key={name} aria-current={step === i ? 'step' : undefined} className="flex items-center gap-2">
                {i > 0 && <span className="mx-3 h-px w-7 bg-stone" />}
                <span className={`grid size-7 place-items-center rounded-full border text-xs ${i <= step ? 'bg-night text-paper' : 'border-stone'}`}>{i < step ? '✓' : i+1}</span>{name}
            </li>)}
        </ol>
        <div className="hidden items-center gap-3 lg:flex"><LanguageSelector /> /　JPY</div>
        <span className="lg:hidden">{step+1} / 4　 {steps[step]}</span>
        <span className="absolute top-17 left-0 h-0.5 bg-ink lg:hidden" style={{width: (step+1)*25+'%'}} />
    </header>;
}

function Charges({ stay: s, final = false }: { stay: Stay; final?: boolean }) {
    const catalog = useLanguage();
    const { messages: m, count, yen } = catalog;
    const { rate, subtotal, selected, total, nights, cancel } = quote(s, catalog);
    const breakfast = s.rate === 1 || selected.some(item => item.id === 'breakfast');
    const late = selected.some(item => item.id === 'lateCheckout');
    const experience = selected.some(item => item.id === 'tea' || item.id === 'shiatsu');
    return <div aria-live="polite">
        <div className="my-6 space-y-4 border-y border-stone py-6 text-[15px]">
            <p className={line}><span>{final ? s.room.name + ' · ' + count(nights,'night') : count(nights,'night') + ' × ' + yen(rate.price)}</span>{yen(subtotal)}</p>
            {selected.map(item => <p key={item.id} className={line}><span>{item.id === 'tea' && s.guests === 2 ? m.teaForTwo : item.name}</span>{yen(item.price)}</p>)}
        </div>
        <p className={line + (final ? ' text-xl' : ' text-2xl')}>
            {final ? (s.rate === 2 ? m.total : m.totalDue) : <span className="font-serif text-3xl font-light">{m.total}</span>}
            <span>{yen(total)}</span>
        </p>
        <p className="mt-3 text-[13px] text-ash">
            <span>{m.taxes}{final && <> · {rate.name}</>}</span><br />
            {m.stayTimes}
            {late && <> {m.lateSummary}</>}
            {breakfast && <> {m.breakfastSummary}</>}
        </p>
        <p className="mt-5 text-[13px]">{s.rate === 2 ? m.paymentAtBooking + ' · ' + m.nonRefundable : m.payHotel + ' · ' + cancel}
            {experience && <><br />{m.policy_experiencesText}</>}
        </p>
    </div>;
}

function Details({ advance }: { advance: boolean }) {
    const { messages: m } = useLanguage();
    return <>
        <h1 className={title}><Message id="detailsHeading" /></h1>
        <fieldset className="mt-12 grid gap-x-12 gap-y-7 text-sm text-ash sm:grid-cols-2 lg:gap-y-10">
            <legend className="mb-8 text-eyebrow uppercase text-[#875f35]"><Message id="leadGuest" /></legend>
            {fields.map(([label, name, type]) => <label key={name}>{m[label]}
                <input required autoComplete={name} name={name} type={type} title={type === 'tel' ? m.telephoneHint : undefined} pattern={type === 'tel' ? '(?=.*[0-9]).{6,}' : '.*\\S.*'} />
            </label>)}
            <label><Message id="estimatedArrival" /><select name="time" defaultValue="16:00–17:00">
                {Array.from({length:24-checkInHour},(_,i) => <option key={i}>{checkInHour+i}:00–{checkInHour+i === 23 ? '00' : checkInHour+i+1}:00</option>)}
                <option value="other">{m.otherArrival}</option>
            </select></label>
            <label className="sm:col-span-2"><Message id="requests" />
                <textarea rows={3} name="requests" placeholder={m.preferences} />
            </label>
        </fieldset>
        <h2 className="mt-12 mb-6 font-serif text-4xl font-light">{m.payment}</h2>
        <div className="bg-sand px-5 py-6">◉　{advance ? m.advance : m.payHotel}
            <p className="mt-3 pl-8 text-sm text-ash">{advance ? m.simulated : m.noPayment}</p>
        </div>
    </>;
}

export function Reservation() {
    const catalog = useLanguage();
    const { messages: m, date, count, yen } = catalog;
    const params = useSearchParams();
    const [s, setStay] = useState(() => initialStay(new URLSearchParams(params.toString()), rooms[selectedRoomIndex()]));
    useEffect(() => rememberRoom(s.room.number), [s.room.number]);
    const [step, setStep] = useState(0);
    const [guest, setGuest] = useState({ first: '', last: '' });
    const guestName = m.guestName.replace(/\{(first|last)\}/g, (_, key: 'first' | 'last') => guest[key]);
    const [beforeTerms, terms, afterTerms] = m.bookingAgreement.split('*');
    const { rate, extras } = quote(s, catalog);
    const update = (patch: Partial<Stay>) => setStay({...s, ...patch});

    function go(next: number) {
        setStep(next);
        window.scrollTo({top: 0, behavior:'instant'});
        document.getElementById('reservation')?.focus({preventScroll:true});
    }

    function reset() {
        setStay(initialStay());
        setGuest({ first: '', last: '' });
        go(0);
    }

    return <main className="reservation text-base" id="reservation" tabIndex={-1}>
        <Progress step={step} />
        {step === 3 ? <>
            <section className="relative isolate grid min-h-[max(23rem,30vw)] place-content-center gap-10 bg-night text-center text-paper print:min-h-32 print:gap-2 print:text-ink">
                <Image src={courtyard} alt="" fill sizes="100vw" className="-z-10 object-cover brightness-65 print:hidden" />
                <p className="text-eyebrow uppercase"><Message id="confirmed" /></p>
                <h1 className="hero-fade font-serif text-[clamp(2.6rem,5.6vw,6rem)] leading-none font-light print:text-3xl"><Message id="confirmedHeading" /></h1>
                <p className="tracking-widest">NAGI-{s.arrival.slice(2).replaceAll('-','')}-084</p>
            </section>
            <div className="mx-auto grid w-[89%] max-w-308 gap-y-10 py-12 lg:grid-cols-[46%_45%] lg:justify-between">
                <section>
                    <h2 className="font-serif text-5xl font-light"><Message id="stayHeading" /></h2>
                    <p className="mt-5 break-words text-ash">{guestName}　·　{count(s.guests,'adult')}　·　{count(s.quantity,'room')}</p>
                    <div className="mt-10 grid grid-cols-2 text-lg">
                        {[m.checkIn,m.checkOut].map((label,i) => <p key={label}>
                            <span className="mb-3 block text-eyebrow uppercase text-[#875f35]">{label}</span>{date(i ? s.departure : s.arrival)}
                        </p>)}
                    </div>
                    <Charges stay={s} final />
                </section>
                <section>
                    <Image src={entrance} alt={m.entranceAlt} className="aspect-[2.4] w-full object-cover object-[center_38%] print:hidden" />
                    <h2 className="my-5 font-serif text-4xl font-light"><Message id="finding" /></h2>
                    <p className="text-ash">{m.districtAddress}</p>
                    <p className="mt-2 text-sm text-ash">{m.nearestStation}</p>
                    <p className="mt-2 text-xs text-ash">{m.locationNote}</p>
                    <Link href="/location" className="mt-7 inline-flex gap-4 border-b pb-1 text-sm">{m.access} <ArrowUpRight className="size-4" /></Link>
                </section>
                <div className="grid items-center gap-8 border-t border-stone pt-9 text-sm lg:col-span-2 lg:grid-cols-[240px_auto_1fr]">
                    <button className="primary print:hidden" aria-label={m.printConfirmation} onClick={() => window.print()}><Message id="save" /></button>
                    <button className="justify-self-center border-b print:hidden" onClick={reset}><Message id="restart" /></button>
                    <p className="text-[13px] text-ash lg:justify-self-end"><Message id="demoConfirmation" /></p>
                </div>
            </div>
        </> : <form onSubmit={event => {
            event.preventDefault();
            if (step === 2) {
                const data = new FormData(event.currentTarget);
                setGuest({ first: String(data.get('given-name')), last: String(data.get('family-name')) });
            }
            go(step + 1);
        }}>
            {step === 0 && <ChooseStay stay={s} update={update} reset={reset} />}
            <div hidden={step === 0} className="mx-auto w-[89%] max-w-320 py-9 lg:py-14">
                <button type="button" className="mb-6 text-sm" onClick={() => go(step-1)}>←　 {step === 1 ? m.backStay : m.backExtras}</button>
                <div className="grid items-start gap-y-8 lg:grid-cols-[61%_33.3%] lg:justify-between">
                    {step === 1 && <section>
                        <h1 className={title}><Message id="extrasHeading" /></h1>
                        <p className="mt-4 mb-9 text-ash"><Message id="extrasIntro" /></p>
                        {extras.map(item => {
                            const added = s.extras.includes(item.id);
                            return <article key={item.id} className="grid grid-cols-[27%_1fr] gap-4 border-t border-stone py-6 lg:grid-cols-[24%_1fr_128px] xl:gap-7">
                                <Image src={item.photo} alt="" className="aspect-[.92] w-full object-cover lg:aspect-[1.4]" />
                                <div>
                                    <h2 className="font-serif text-2xl font-light xl:text-[34px]">{item.name}</h2>
                                    <p className="my-3 text-xs lg:text-sm">{item.text}</p>
                                    <p className="text-xs text-ash lg:text-sm">{item.note}</p>
                                </div>
                                <div className="col-span-2 flex items-center justify-between self-center lg:col-span-1 lg:flex-col-reverse lg:gap-2">
                                    <span className="lg:hidden">{yen(item.price)}</span>
                                    <button type="button" aria-pressed={added} aria-label={(added ? m.removeExtra : m.addExtra).replace('{extra}', item.name)}
                                        className="h-11 w-32 border border-night text-sm aria-pressed:bg-night aria-pressed:text-paper"
                                        onClick={() => update({ extras: added ? s.extras.filter(x => x !== item.id) : [...s.extras,item.id] })}>
                                        {added ? `${m.remove} −` : `${m.add}  ＋`}
                                    </button>
                                </div>
                            </article>;
                        })}
                    </section>}
                    <fieldset disabled={step !== 2} hidden={step !== 2}><Details advance={s.rate === 2} /></fieldset>
                    <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mt-6">
                        <div className="bg-[#ebe7dc] px-5 pt-6 pb-12 lg:p-8 lg:pb-20">
                            <div className={line}>
                                <h2 className="font-serif text-3xl font-light lg:text-4xl"><Message id="stayHeading" /></h2>
                                <button type="button" className="border-b text-sm" onClick={() => go(0)}>{m.edit}</button>
                            </div>
                            <Image src={s.room.photo} alt="" className="mt-6 hidden aspect-[2.25] w-full object-cover lg:block" />
                            <p className="mt-5 text-lg">{s.room.name}{s.quantity > 1 && ' × ' + s.quantity}</p>
                            <p className="mt-2 text-sm text-ash">{date(s.arrival, s.arrival.slice(0, 4) !== s.departure.slice(0, 4))} – {date(s.departure)} · {count(s.guests,'adult')}</p>
                            <p className="mt-1 text-sm text-ash">{rate.name} · {s.rate === 2 ? m.nonRefundable : m.flexible}</p>
                            <Charges stay={s} />
                        </div>
                        {step === 1 && <div className="mt-6 text-center">
                            <button className="primary">{m.continueDetails}</button>
                            <button type="button" className="mt-6 border-b text-sm" onClick={() => { update({extras:[]}); go(2); }}>{m.skipExtras}</button>
                        </div>}
                    </aside>
                    {step === 2 && <div>
                        <div className="mb-7 flex items-center gap-3 text-sm">
                            <input id="agreement" type="checkbox" className="size-5 shrink-0" required aria-labelledby="agreement-text" />
                            <span id="agreement-text">
                                <label htmlFor="agreement">{beforeTerms}</label>
                                <BookingPolicyButton className="underline underline-offset-4">{terms}</BookingPolicyButton>
                                <label htmlFor="agreement">{afterTerms}</label>
                            </span>
                        </div>
                        <button className="primary lg:max-w-86">{m.confirm}</button>
                        <p className="mt-5 text-[13px] text-ash"><Message id="demo" /></p>
                    </div>}
                </div>
            </div>
        </form>}
    </main>;
}
