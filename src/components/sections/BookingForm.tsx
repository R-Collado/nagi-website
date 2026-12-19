'use client';

import { useState } from 'react';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';

function osakaToday() {
    return new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'Asia/Tokyo',
    }).format(new Date());
}

function nextDay(date: string) {
    const day = new Date(date);
    day.setUTCDate(day.getUTCDate() + 1);
    return day.toISOString().slice(0, 10);
}

const labelStyle = 'min-w-0 text-[0.625rem] uppercase tracking-widest text-gold';
const fieldStyle = 'relative mt-2 flex min-h-11 items-center justify-between border-b border-gold/65 text-sm normal-case tracking-normal text-paper focus-within:outline-2 focus-within:outline-offset-4';

function Chevron() {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none size-4 shrink-0" fill="none" stroke="currentColor">
            <path d="m3 3 5 10 5-10" />
        </svg>
    );
}

function DateField({ label, value, min, onChange }: {
    label: string;
    value: string;
    min?: string;
    onChange: (date: string) => void;
}) {
    return (
        <label className={labelStyle}>
            {label}
            <span className={fieldStyle}>
                <span aria-hidden="true">
                    {value ? new Date(value).toLocaleDateString('en-GB', {
                        day: 'numeric', month: 'short', year: '2-digit', timeZone: 'UTC',
                    }) : 'Select date'}
                </span>
                <Chevron />
                <input
                    type="date"
                    name={label.toLowerCase()}
                    required
                    min={min}
                    value={value}
                    onChange={event => onChange(event.target.value)}
                    className="absolute inset-0 size-full cursor-pointer opacity-0 focus-visible:bg-night focus-visible:opacity-100 focus-visible:scheme-dark [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                />
            </span>
        </label>
    );
}

export function BookingForm() {
    const [today, setToday] = useState('');
    const [arrival, setArrival] = useState('');
    const [departure, setDeparture] = useState('');

    return (
        <form
            aria-label="Stay dates and guests"
            onFocus={() => setToday(osakaToday())}
            onPointerDown={() => setToday(osakaToday())}
            onSubmit={event => event.preventDefault()}
            className="grid grid-cols-3 items-end gap-x-3 gap-y-8 border-b border-paper/20 py-10 sm:gap-x-6 md:grid-cols-[repeat(3,minmax(0,1fr))_auto] md:py-12"
        >
            <DateField
                label="Arrival"
                value={arrival}
                min={today}
                onChange={date => {
                    setArrival(date);
                    if (departure <= date) setDeparture('');
                }}
            />
            <DateField
                label="Departure"
                value={departure}
                min={arrival || today ? nextDay(arrival || today) : undefined}
                onChange={setDeparture}
            />
            <label className={labelStyle}>
                Guests
                <span className={fieldStyle}>
                    <select name="guests" defaultValue="2" className="absolute inset-0 w-full cursor-pointer appearance-none bg-night pr-4">
                        {[1, 2, 3, 4].map(count => (
                            <option key={count} value={count}>{count} {count === 1 ? 'adult' : 'adults'}</option>
                        ))}
                    </select>
                    <span className="pointer-events-none absolute right-0"><Chevron /></span>
                </span>
            </label>
            <button disabled className="relative col-span-3 flex min-h-12 items-center justify-center bg-cream px-10 text-sm text-ink md:col-span-1 md:pr-12 md:pl-5">
                Check availability
                <ArrowUpRight className="absolute right-4 size-4" />
            </button>
        </form>
    );
}
