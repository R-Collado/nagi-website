import { cancellationDeadline } from '@/data/bookingPolicy';
import { rooms } from '@/data/rooms';
import breakfast from '@/images/dining/sumi/02-sea-bass.webp';
import tea from '@/images/wellness/tea-rituals.webp';
import massage from '@/images/wellness/treatments.webp';

export const yen = (amount: number) => '¥' + amount.toLocaleString('en-US');
export const count = (n: number, unit: string) => n + ' ' + unit + (n === 1 ? '' : 's');
export const date = (iso: string, year = true) => new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: year ? 'numeric' : undefined, timeZone: 'UTC',
});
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
        rate: 0, extras: [] as string[],
    };
}

export type Stay = ReturnType<typeof initialStay>;
export const base = (room: Stay['room']) => [32000,42000,68000,112000][Number(room.number)-1];

export function quote(s: Stay) {
    const nights = (Date.parse(s.departure) - Date.parse(s.arrival)) / 86400000;
    const deadline = cancellationDeadline(s.arrival);
    const cutoff = new Date(deadline).toLocaleString('en-GB', {
        timeZone: 'Asia/Tokyo', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
    });
    const cancel = (Date.now() > deadline ? 'Free cancellation ended ' : 'Cancel free until ') + cutoff + ' JST';
    const price = base(s.room) * s.quantity;
    const rates = [
        { name: 'Room only', note: 'Pay at the hotel', condition: cancel, section: 'flexible', price },
        { name: 'Breakfast included', note: 'Breakfast for all guests', condition: cancel, section: 'flexible', price: price + 2000 * s.guests },
        { name: 'Advance purchase', note: 'Pay now', condition: 'Non-refundable', section: 'advance', price: price * .9 },
    ] as const;
    const extras = [
        { name: 'Breakfast at Sumi', photo: breakfast, text: 'A Japanese breakfast each morning.', note: '¥2,000 per guest per morning', price: 2000 * s.guests * nights },
        { name: 'Tea ritual', photo: tea, text: 'Whisk matcha with your host.', note: '¥4,500 per guest · 45 min', price: 4500 * s.guests },
        { name: 'Japanese shiatsu', photo: massage, text: 'A 60-minute massage in your room.', note: '¥14,000 per session', price: 14000 },
        { name: 'Late checkout', photo: rooms[0].photo, text: 'Keep your room until 2 pm.', note: '¥6,000 per room · On request', price: 6000 * s.quantity },
    ].filter((_, i) => i !== 0 || s.rate !== 1);
    const selected = extras.filter(item => s.extras.includes(item.name));
    const rate = rates[s.rate];
    const subtotal = rate.price * nights;
    return { rates, rate, nights, cancel, extras, selected, subtotal, total: selected.reduce((sum, item) => sum + item.price, subtotal) };
}
