import { useLanguage } from '@/data/language';
import { rooms } from '@/data/rooms';

export function useRoomCopy() {
    const { messages: m } = useLanguage();
    const copy = new Map([
        ['01', { view: m.streetView, bed: m.queenBed, description: m.classicDescription }],
        ['02', { view: m.mapleCourt, bed: m.kingBed, description: m.courtyardDescription }],
        ['03', { view: m.gardenView, bed: m.kingBed, description: m.gardenDescription }],
        ['04', { view: m.terraceView, bed: m.twoKings, description: m.residenceDescription }],
    ]);
    return {
        m,
        rooms: rooms.map(room => {
            const local = copy.get(room.number);
            if (!local) return room;
            const guests = m.roomCapacity.replace('{count}', String(room.guests));
            return {
                ...room, view: local.view, bedding: local.bed, description: local.description,
                details: `${room.area} m²   ·   ${guests}   ·   ${local.bed}`,
            };
        }),
    };
}
