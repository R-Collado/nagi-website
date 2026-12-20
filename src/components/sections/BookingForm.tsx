'use client';

import { useLanguage } from '@/data/language';
import { useEffect, useRef, useState } from 'react';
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

function DateField({ field, value, arrival, onChange }: {
    field: 'arrival' | 'departure';
    value: string;
    arrival?: string;
    onChange: (date: string) => void;
}) {
    const { messages, locale } = useLanguage();
    const [today, setToday] = useState('');
    const min = arrival === undefined || !today
        ? today
        : nextDay(arrival > today ? arrival : today);

    return (
        <div className="min-w-0">
            <input type="hidden" name={field} value={value} />
            <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={Boolean(today)}
                onClick={() => setToday(osakaToday())}
                className={`${labelStyle} block w-full cursor-pointer text-left`}
            >
                {messages[field]}
                <span className={fieldStyle}>
                    {value ? new Date(value).toLocaleDateString(locale, {
                        day: 'numeric', month: 'short', year: '2-digit', timeZone: 'UTC',
                    }) : messages.selectDate}
                    <Chevron />
                </span>
            </button>
            {today && (
                <BookingCalendar
                    field={field}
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

function GuestField() {
    const { messages, count: formatCount } = useLanguage();
    const [guests, setGuests] = useState(2);
    const [open, setOpen] = useState(false);
    const field = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        function dismiss(event: PointerEvent) {
            if (!field.current?.contains(event.target as Node)) setOpen(false);
        }
        document.addEventListener('pointerdown', dismiss);
        return () => document.removeEventListener('pointerdown', dismiss);
    }, [open]);

    function close() {
        setOpen(false);
        trigger.current?.focus();
    }

    return (
        <div
            ref={field}
            className="relative min-w-0"
            onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
            onKeyDown={event => {
                if (open && event.key === 'Escape') close();
            }}
        >
            <input type="hidden" name="guests" value={guests} />
            <button
                ref={trigger}
                onMouseDown={event => event.preventDefault()}
                type="button"
                aria-expanded={open}
                className={`${labelStyle} block w-full cursor-pointer text-left`}
                onClick={() => setOpen(!open)}
                onKeyDown={event => {
                    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                        event.preventDefault();
                        setOpen(true);
                    }
                }}
            >
                {messages.guests}
                <span className={fieldStyle}>
                    {formatCount(guests, 'adult')}
                    <span className={open ? 'rotate-180' : ''}><Chevron /></span>
                </span>
            </button>
            {open && (
                <div
                    role="group"
                    onMouseDown={event => event.preventDefault()}
                    aria-label={messages.adultsLabel}
                    className="absolute right-0 top-full z-10 mt-1 w-full min-w-32 border border-stone bg-cream text-sm text-ink"
                    onKeyDown={event => {
                        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
                        event.preventDefault();
                        const options = Array.from(event.currentTarget.querySelectorAll('button'));
                        const index = options.indexOf(event.target as HTMLButtonElement);
                        const step = event.key === 'ArrowDown' ? 1 : -1;
                        options[(index + step + options.length) % options.length].focus();
                    }}
                >
                    {[1, 2, 3, 4].map(count => (
                        <button
                            key={count}
                            type="button"
                            autoFocus={guests === count}
                            aria-pressed={guests === count}
                            className="flex min-h-11 w-full cursor-pointer items-center justify-between px-3 hover:bg-sand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold aria-pressed:bg-night aria-pressed:text-paper"
                            onClick={() => {
                                setGuests(count);
                                close();
                            }}
                        >
                            {formatCount(count, 'adult')}
                            {guests === count && <span aria-hidden="true" className="text-gold">✓</span>}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export function BookingForm() {
    const { messages } = useLanguage();
    const [arrival, setArrival] = useState('');
    const [departure, setDeparture] = useState('');

    return (
        <form
            aria-label={messages.stayForm}
            action="/reservation" method="get"
            className="grid grid-cols-3 items-end gap-x-3 gap-y-8 border-b border-paper/20 py-10 sm:gap-x-6 md:grid-cols-[repeat(3,minmax(0,1fr))_auto] md:py-12"
        >
            <DateField
                field="arrival"
                value={arrival}
                onChange={date => {
                    setArrival(date);
                    if (departure <= date) setDeparture('');
                }}
            />
            <DateField
                field="departure"
                value={departure}
                arrival={arrival}
                onChange={setDeparture}
            />
            <GuestField />
            <button type="submit" className="cursor-pointer relative col-span-3 flex min-h-12 items-center justify-center bg-cream px-10 text-sm text-ink md:col-span-1 md:pr-12 md:pl-5">
                {messages.checkAvailability}
                <ArrowUpRight className="absolute right-4 size-4" />
            </button>
        </form>
    );
}
