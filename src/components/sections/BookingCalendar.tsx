import { useLanguage } from '@/data/language';
import { closeDialog, openDialog } from '@/components/ui/openDialog';
import { useEffect, useRef, useState } from 'react';

// Treat dates as calendar days, independent of the visitor's time zone.
function iso(date: Date) {
    return date.toISOString().slice(0, 10);
}

type CalendarProps = {
    field: 'arrival' | 'departure';
    value: string;
    min: string;
    today: string;
    onSelect: (date: string) => void;
    onClose: () => void;
};

export function BookingCalendar({ field, value, min, today, onSelect, onClose }: CalendarProps) {
    const { messages, locale } = useLanguage();
    const monthTitle = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' });
    const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
    const dialog = useRef<HTMLDialogElement>(null);
    const navigating = useRef(false);
    const [cursor, setCursor] = useState(value >= min ? value : min);
    const current = new Date(cursor);
    const year = current.getUTCFullYear();
    const month = current.getUTCMonth();
    const first = new Date(Date.UTC(year, month, 1));
    const offset = (first.getUTCDay() + 6) % 7;
    // Label the week starting on the Monday at the beginning of this grid.
    const weekdays = Array.from({ length: 7 }, (_, day) => {
        const name = weekday.format(Date.UTC(year, month, 1 - offset + day));
        return locale === 'en-GB' ? name.slice(0, 2) : name;
    });
    const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

    useEffect(() => {
        openDialog(dialog.current);
    }, []);

    useEffect(() => {
        if (!navigating.current) return;
        navigating.current = false;
        dialog.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
    }, [cursor]);

    function moveTo(date: Date) {
        const next = iso(date);
        if (next < min) navigating.current = false;
        setCursor(next < min ? min : next);
    }

    function changeMonth(step: number) {
        const last = new Date(Date.UTC(year, month + step + 1, 0)).getUTCDate();
        moveTo(new Date(Date.UTC(year, month + step, Math.min(last, current.getUTCDate()))));
    }

    return (
        <dialog
            ref={dialog}
            aria-label={field === 'arrival' ? messages.selectArrival : messages.selectDeparture}
            onClose={onClose}
            onClick={event => {
                if (event.target === event.currentTarget) closeDialog(dialog.current);
            }}
            className="fixed m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-md bg-cream text-ink backdrop:bg-night/65"
        >
            <div className="p-4 sm:p-8">
                <div className="flex items-center justify-between border-b border-stone pb-3">
                    <span className="text-eyebrow uppercase text-taupe">{messages[field]}</span>
                    <button type="button" aria-label={messages.closeCalendar} onClick={() => closeDialog(dialog.current)} className="size-10 cursor-pointer text-xl">×</button>
                </div>
                <div className="my-4 flex items-center justify-between font-serif text-3xl font-light">
                    <button type="button" aria-label={messages.previousMonth} disabled={iso(first) <= min} onClick={() => changeMonth(-1)} className="size-10 cursor-pointer disabled:cursor-default disabled:text-stone">←</button>
                    <h3 aria-live="polite">{monthTitle.format(current)}</h3>
                    <button type="button" aria-label={messages.nextMonth} onClick={() => changeMonth(1)} className="size-10 cursor-pointer">→</button>
                </div>
                <div className="grid grid-cols-7 text-center text-sm" onKeyDown={event => {
                    const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
                    const step = steps[event.key];
                    if (!step || event.altKey || event.metaKey) return;
                    event.preventDefault();
                    navigating.current = true;
                    moveTo(new Date(Date.UTC(year, month, current.getUTCDate() + step)));
                }}>
                    {weekdays.map(day => (
                        <span key={day} className="pb-3 text-xs uppercase tracking-widest text-taupe">
                            {day}
                        </span>
                    ))}
                    {Array.from({ length: days }, (_, i) => {
                        const date = new Date(Date.UTC(year, month, i + 1));
                        const key = iso(date);
                        return (
                            <button
                                type="button"
                                key={key}
                                style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                                disabled={key < min}
                                tabIndex={key === cursor ? 0 : -1}
                                aria-label={fullDate.format(date)}
                                aria-current={key === today ? 'date' : undefined}
                                aria-pressed={key === value}
                                onClick={() => {
                                    onSelect(key);
                                    closeDialog(dialog.current);
                                }}
                                className="h-11 cursor-pointer enabled:hover:bg-gold/35 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold disabled:cursor-default disabled:text-stone aria-current:underline aria-current:decoration-gold aria-current:underline-offset-4 aria-pressed:bg-night aria-pressed:text-paper aria-pressed:enabled:hover:bg-night"
                            >
                                {i + 1}
                            </button>
                        );
                    })}
                </div>
            </div>
        </dialog>
    );
}
