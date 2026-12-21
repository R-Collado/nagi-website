'use client';

import { breakfastPrice } from '@/data/hotel';
import { useLanguage } from '@/data/language';
import { useRoomCopy } from '@/i18n/useRoomCopy';

export function BreakfastAnswer() {
    const { messages, yen } = useLanguage();
    return messages.breakfastAnswer.replace('{price}', yen(breakfastPrice));
}

export function RoomRows() {
    const { rooms, m } = useRoomCopy();
    return (
        <tbody>
            {rooms.map(room => (
                <tr key={room.number} className="border-t border-stone">
                    <th scope="row" className="py-3 font-serif text-2xl font-light">{room.name}</th>
                    <td>{room.area} m²</td><td>{room.guests}</td><td>{room.bedding}</td>
                    <td>{room.view}</td><td>{room.outdoorBath ? m.privateBath : '—'}</td>
                </tr>
            ))}
        </tbody>
    );
}
