'use client';

import { useState } from 'react';
import { BookingCalendar } from '@/components/sections/BookingCalendar';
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

function DateField({ label, value, arrival, onChange }: {
    label: string;
    value: string;
    arrival?: string;
    onChange: (date: string) => void;
}) {
    const [today, setToday] = useState('');
    const min = arrival === undefined || !today
        ? today
        : nextDay(arrival > today ? arrival : today);

    return (
        <div className="min-w-0">
            <input type="hidden" name={label.toLowerCase()} value={value} />
            <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={Boolean(today)}
                onClick={() => setToday(osakaToday())}
                className={`${labelStyle} block w-full cursor-pointer text-left`}
            >
                {label}
                <span className={fieldStyle}>
                    {value ? new Date(value).toLocaleDateString('en-GB', {
                        day: 'numeric', month: 'short', year: '2-digit', timeZone: 'UTC',
                    }) : 'Select date'}
                    <Chevron />
                </span>
            </button>
            {today && (
                <BookingCalendar
                    label={label}
                    value={value}
                    min={min}
                    today={today}
                    onSelect={onChange}
                    onClose={() => setToday('')}
                />
            )}
        </div>
    );
}

export function BookingForm() {
    const [arrival, setArrival] = useState('');
    const [departure, setDeparture] = useState('');

    return (
        <form
            aria-label="Stay dates and guests"
            onSubmit={event => event.preventDefault()}
            className="grid grid-cols-3 items-end gap-x-3 gap-y-8 border-b border-paper/20 py-10 sm:gap-x-6 md:grid-cols-[repeat(3,minmax(0,1fr))_auto] md:py-12"
        >
            <DateField
                label="Arrival"
                value={arrival}
                onChange={date => {
                    setArrival(date);
                    if (departure <= date) setDeparture('');
                }}
            />
            <DateField
                label="Departure"
                value={departure}
                arrival={arrival}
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
