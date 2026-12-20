'use client';

import { BookingPolicyButton } from '@/components/ui/BookingPolicyDialog';
import { bookingPolicy, checkInHour } from '@/data/bookingPolicy';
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
import entrance from '@/images/location/entrance.webp';
import { ChooseStay } from './ChooseStay';
import { count, date, initialStay, quote, yen, type Stay } from './stay';
import './reservation.css';

const steps = ['Your stay','Extras','Details','Confirmation'];
const title = 'font-serif text-[clamp(2.5rem,5vw,5rem)] font-light leading-tight';
const line = 'flex items-center justify-between gap-4';
const fields = [
    ['First name','given-name','text'], ['Last name','family-name','text'],
    ['Email address','email','email'], ['Telephone','tel','tel'], ['Country of residence','country-name','text'],
];

function Progress({ step }: { step: number }) {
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
    const { rate, subtotal, selected, total, nights, cancel } = quote(s);
    return <div aria-live="polite">
        <div className="my-6 space-y-4 border-y border-stone py-6 text-[15px]">
            <p className={line}><span>{final ? s.room.name + ' · ' + count(nights,'night') : count(nights,'night') + ' × ' + yen(rate.price)}</span>{yen(subtotal)}</p>
            {selected.map(item => <p key={item.name} className={line}><span>{item.name}{item.name === 'Tea ritual' && s.guests === 2 && ' for two'}</span>{yen(item.price)}</p>)}
        </div>
        <p className={line + (final ? ' text-xl' : ' text-2xl')}>
            {final ? (s.rate === 2 ? 'Total' : 'Total due at hotel') : <span className="font-serif text-3xl font-light">Total</span>}
            <span>{yen(total)}</span>
        </p>
        <p className="mt-3 text-[13px] text-ash">Taxes and fees included.</p>
        <p className="mt-5 text-[13px]">{s.rate === 2 ? 'Advance purchase · Non-refundable' : 'Pay at the hotel · ' + cancel}</p>
    </div>;
}

function Details({ advance }: { advance: boolean }) {
    return <>
        <h1 className={title}>Your <em>details.</em></h1>
        <fieldset className="mt-12 grid gap-x-12 gap-y-7 text-sm text-ash sm:grid-cols-2 lg:gap-y-10">
            <legend className="mb-8 text-eyebrow uppercase text-[#875f35]">Lead guest</legend>
            {fields.map(([label, name, type]) => <label key={name}>{label}
                <input required autoComplete={name} name={name} type={type} pattern={type === 'tel' ? '(?=.*[0-9]).{6,}' : '.*\\S.*'} />
            </label>)}
            <label>Estimated arrival<select name="time" defaultValue="16:00 – 17:00">
                {Array.from({length:24-checkInHour},(_,i) => <option key={i}>{checkInHour+i}:00 – {checkInHour+i+1}:00</option>)}
                <option>Other / unsure</option>
            </select></label>
            <label className="sm:col-span-2">Special requests (optional)
                <textarea rows={3} name="requests" placeholder="Dietary needs, accessibility or preferences" />
            </label>
        </fieldset>
        <h2 className="mt-12 mb-6 font-serif text-4xl font-light">Payment</h2>
        <div className="bg-sand px-5 py-6">◉　{advance ? 'Advance purchase' : 'Pay at the hotel'}
            <p className="mt-3 pl-8 text-sm text-ash">{advance ? 'Payment at booking is simulated.' : 'No payment is due today.'}</p>
        </div>
    </>;
}

export function Reservation() {
    const params = useSearchParams();
    const [s, setStay] = useState(() => initialStay(new URLSearchParams(params.toString()), rooms[selectedRoomIndex()]));
    useEffect(() => rememberRoom(s.room.number), [s.room.number]);
    const [step, setStep] = useState(0);
    const [guest, setGuest] = useState('');
    const { rate, extras } = quote(s);
    const update = (patch: Partial<Stay>) => setStay({...s, ...patch});

    function go(next: number) {
        setStep(next);
        window.scrollTo({top: 0, behavior:'instant'});
        document.getElementById('reservation')?.focus({preventScroll:true});
    }

    function reset() {
        setStay(initialStay());
        setGuest('');
        go(0);
    }

    return <main className="reservation text-base" id="reservation" tabIndex={-1}>
        <Progress step={step} />
        {step === 3 ? <>
            <section className="relative isolate grid min-h-[max(23rem,30vw)] place-content-center gap-10 bg-night text-center text-paper print:min-h-32 print:gap-2 print:text-ink">
                <Image src={courtyard} alt="" fill sizes="100vw" className="-z-10 object-cover brightness-65 print:hidden" />
                <p className="text-eyebrow uppercase">Reservation confirmed</p>
                <h1 className="font-serif text-[clamp(2.6rem,5.6vw,6rem)] leading-none font-light print:text-3xl">Your quiet corner<br/><em>awaits.</em></h1>
                <p className="tracking-widest">NAGI-{s.arrival.slice(2).replaceAll('-','')}-084</p>
            </section>
            <div className="mx-auto grid w-[89%] max-w-308 gap-y-10 py-12 lg:grid-cols-[46%_45%] lg:justify-between">
                <section>
                    <h2 className="font-serif text-5xl font-light">Your <em>stay</em></h2>
                    <p className="mt-5 break-words text-ash">{guest}　·　{count(s.guests,'adult')}　·　{count(s.quantity,'room')}</p>
                    <div className="mt-10 grid grid-cols-2 text-lg">
                        {['Check-in','Check-out'].map((label,i) => <p key={label}>
                            <span className="mb-3 block text-eyebrow uppercase text-[#875f35]">{label}</span>{date(i ? s.departure : s.arrival)}
                        </p>)}
                    </div>
                    <Charges stay={s} final />
                </section>
                <section>
                    <Image src={entrance} alt="Kitahama street" className="aspect-[2.4] w-full object-cover print:hidden" />
                    <h2 className="my-5 font-serif text-4xl font-light">Finding <em>NAGI.</em></h2>
                    <p className="text-ash">Kitahama, Chuo-ku, Osaka</p>
                    <Link href="/location" className="mt-7 inline-flex gap-4 border-b pb-1 text-sm">Location &amp; access <ArrowUpRight className="size-4" /></Link>
                </section>
                <div className="grid items-center gap-8 border-t border-stone pt-9 text-sm lg:col-span-2 lg:grid-cols-[240px_auto_1fr]">
                    <button className="primary print:hidden" onClick={() => window.print()}>Save confirmation</button>
                    <button className="justify-self-center border-b print:hidden" onClick={reset}>Start another stay</button>
                    <p className="text-[13px] text-ash lg:justify-self-end">Sample confirmation only. No email was sent.</p>
                </div>
            </div>
        </> : <form onSubmit={event => {
            event.preventDefault();
            if (step === 2) {
                const data = new FormData(event.currentTarget);
                setGuest(data.get('given-name') + ' ' + data.get('family-name'));
            }
            go(step + 1);
        }}>
            {step === 0 && <ChooseStay stay={s} update={update} reset={reset} />}
            <div hidden={step === 0} className="mx-auto w-[89%] max-w-320 py-9 lg:py-14">
                <button type="button" className="mb-6 text-sm" onClick={() => go(step-1)}>←　 Back to {step === 1 ? 'your stay' : 'extras'}</button>
                <div className="grid items-start gap-y-8 lg:grid-cols-[61%_33.3%] lg:justify-between">
                    {step === 1 && <section>
                        <h1 className={title}>Enhance your <em>stay.</em></h1>
                        <p className="mt-4 mb-9 text-ash">Optional experiences for your visit.</p>
                        {extras.map(item => {
                            const added = s.extras.includes(item.name);
                            return <article key={item.name} className="grid grid-cols-[27%_1fr] gap-4 border-t border-stone py-6 lg:grid-cols-[24%_1fr_128px] xl:gap-7">
                                <Image src={item.photo} alt="" className="aspect-[.92] w-full object-cover lg:aspect-[1.4]" />
                                <div>
                                    <h2 className="font-serif text-2xl font-light xl:text-[34px]">{item.name}</h2>
                                    <p className="my-3 text-xs lg:text-sm">{item.text}</p>
                                    <p className="text-xs text-ash lg:text-sm">{item.note}</p>
                                </div>
                                <div className="col-span-2 flex items-center justify-between self-center lg:col-span-1 lg:flex-col-reverse lg:gap-2">
                                    <span className="lg:hidden">{yen(item.price)}</span>
                                    <button type="button" aria-pressed={added} aria-label={item.name}
                                        className="h-11 w-32 border border-night text-sm aria-pressed:bg-night aria-pressed:text-paper"
                                        onClick={() => update({ extras: added ? s.extras.filter(x => x !== item.name) : [...s.extras,item.name] })}>
                                        {added ? 'Remove −' : 'Add  ＋'}
                                    </button>
                                </div>
                            </article>;
                        })}
                    </section>}
                    <fieldset disabled={step !== 2} hidden={step !== 2}><Details advance={s.rate === 2} /></fieldset>
                    <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mt-6">
                        <div className="bg-[#ebe7dc] px-5 pt-6 pb-12 lg:p-8 lg:pb-20">
                            <div className={line}>
                                <h2 className="font-serif text-3xl font-light lg:text-4xl">Your <em>stay</em></h2>
                                <button type="button" className="border-b text-sm" onClick={() => go(0)}>Edit</button>
                            </div>
                            <Image src={s.room.photo} alt="" className="mt-6 hidden aspect-[2.25] w-full object-cover lg:block" />
                            <p className="mt-5 text-lg">{s.room.name}{s.quantity > 1 && ' × ' + s.quantity}</p>
                            <p className="mt-2 text-sm text-ash">{date(s.arrival,false)} – {date(s.departure)} · {count(s.guests,'adult')}</p>
                            <p className="mt-1 text-sm text-ash">{rate.name} · {s.rate === 2 ? 'Non-refundable' : 'Flexible'}</p>
                            <Charges stay={s} />
                        </div>
                        {step === 1 && <div className="mt-6 text-center">
                            <button className="primary">Continue to details</button>
                            <button type="button" className="mt-6 border-b text-sm" onClick={() => { update({extras:[]}); go(2); }}>Continue without extras</button>
                        </div>}
                    </aside>
                    {step === 2 && <div>
                        <div className="mb-7 flex items-center gap-3 text-sm">
                            <input id="agreement" type="checkbox" className="size-5 shrink-0" required aria-labelledby="agreement-text" />
                            <span id="agreement-text">
                                <label htmlFor="agreement">I agree to the </label>
                                <BookingPolicyButton className="underline underline-offset-4">{bookingPolicy.agreement}</BookingPolicyButton>.
                            </span>
                        </div>
                        <button className="primary lg:max-w-86">Confirm reservation</button>
                        <p className="mt-5 text-[13px] text-ash">Demo only. No booking or payment will be made.</p>
                    </div>}
                </div>
            </div>
        </form>}
    </main>;
}
