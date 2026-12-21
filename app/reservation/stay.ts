import { breakfastPrice, shiatsu, teaRitual } from '@/data/hotel';
import type { Catalog } from '@/i18n/catalog';
import { cancellationDeadline } from '@/data/bookingPolicy';
import { rooms } from '@/data/rooms';
import breakfast from '@/images/dining/sumi/02-sea-bass.webp';
import tea from '@/images/wellness/tea-rituals.webp';
import massage from '@/images/wellness/treatments.webp';

type ExtraId = 'breakfast' | 'tea' | 'shiatsu' | 'lateCheckout';

export const shift = (iso: string, days: number) =>
    new Date(Date.parse(iso) + days * 86400000).toISOString().slice(0, 10);

export function initialStay(params = new URLSearchParams(), defaultRoom = rooms[0]) {
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date());
    const valid = (s: string) => /^\d{4}-\d\d-\d\d$/.test(s) && s >= today && s < '9999' && Number.isFinite(Date.parse(s)) && shift(s, 0) === s;
    const start = params.get('arrival') || '';
    const end = params.get('departure') || '';
    const arrival = valid(start) ? start : today;
    const requestedGuests = Number(params.get('guests'));
    const guests = [1,2,3,4].includes(requestedGuests) ? requestedGuests : 2;
    const preferred = rooms.find(r => r.number === params.get('room')) ?? defaultRoom;
    return {
        today, arrival, departure: valid(end) && end > arrival ? end : shift(arrival, 2),
        guests, quantity: 1,
        room: guests > preferred.guests ? rooms[3] : preferred,
        rate: 0, extras: [] as ExtraId[],
    };
}

export type Stay = ReturnType<typeof initialStay>;
export const base = (room: Stay['room']) => [32000,42000,68000,112000][Number(room.number)-1];

export function quote(s: Stay, { messages: m, locale, yen }: Catalog) {
    const nights = (Date.parse(s.departure) - Date.parse(s.arrival)) / 86400000;
    const deadline = cancellationDeadline(s.arrival);
    const cutoff = new Date(deadline).toLocaleString(locale, {
        timeZone: 'Asia/Tokyo', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
    const cancel = (Date.now() > deadline ? m.cancelEnded : m.cancelUntil).replace('{date}', cutoff);
    const price = base(s.room) * s.quantity;
    const rates = [
        { name: m.roomOnly, note: m.payHotel, condition: cancel, section: 'flexible', price },
        { name: m.breakfastIncluded, note: m.breakfastAll, condition: cancel, section: 'flexible', price: price + breakfastPrice * s.guests },
        { name: m.advance, note: m.payNow, condition: m.nonRefundable, section: 'advance', price: price * .9 },
    ] as const;
    const extras = ([
        { id: 'breakfast', name: m.breakfast, photo: breakfast, text: m.breakfastText, note: m.breakfastNote.replace('{price}', yen(breakfastPrice)), price: breakfastPrice * s.guests * nights },
        { id: 'tea', name: m.tea, photo: tea, text: m.teaText, note: m.teaNote.replace('{price}', yen(teaRitual.price)), price: teaRitual.price * s.guests },
        { id: 'shiatsu', name: m.shiatsu, photo: massage, text: m.shiatsuText, note: m.shiatsuNote.replace('{price}', yen(shiatsu.price)), price: shiatsu.price },
        { id: 'lateCheckout', name: m.lateCheckout, photo: rooms[0].photo, text: m.lateCheckoutText, note: m.lateCheckoutNote.replace('{price}', yen(6000)), price: 6000 * s.quantity },
    ] as const).filter(item => item.id !== 'breakfast' || s.rate !== 1);
    const selected = extras.filter(item => s.extras.includes(item.id));
    const rate = rates[s.rate];
    const subtotal = rate.price * nights;
    return { rates, rate, nights, cancel, extras, selected, subtotal, total: selected.reduce((sum, item) => sum + item.price, subtotal) };
}
