import Image from 'next/image';
import { useRoomCopy } from '@/i18n/useRoomCopy';
import emptyPlan from '@/images/plan/00-none.webp';

type Props = {
    selected: number | null;
    onSelect: (index: number) => void;
};

export function RoomPlan({ selected, onSelect }: Props) {
    const { rooms, m } = useRoomCopy();
    const room = selected === null ? null : rooms[selected];
    return (
        <figure>
            <div className="relative">
                <div className="grid isolate">
                    {[emptyPlan, ...rooms.map(item => item.plan)].map(image => (
                        <Image
                            key={image.src}
                            src={image}
                            alt={m.planAlt}
                            aria-hidden={image !== (room?.plan ?? emptyPlan)}
                            sizes="(min-width: 1024px) 50vw, 95vw"
                            className="col-start-1 row-start-1 w-full mix-blend-plus-lighter motion-safe:transition-opacity motion-safe:duration-500 aria-hidden:opacity-0"
                        />
                    ))}
                </div>
                {rooms.map((item, index) => (
                    <button
                        key={item.number}
                        type="button"
                        style={item.marker}
                        aria-label={m.showRoom.replace('{room}', item.name)}
                        aria-pressed={selected === index}
                        onClick={() => onSelect(index)}
                        className="absolute size-11 -translate-1/2 cursor-pointer rounded-full hover:ring-1 hover:ring-taupe focus-visible:outline-2"
                    />
                ))}
            </div>
            <figcaption aria-live="polite" className="mx-auto mt-5 w-5/6 border-t border-stone pt-4 font-serif text-caption font-light">
                {room ? <>{room.number}　<em>{room.name} · {room.view}</em></> : m.selectRoom}
            </figcaption>
        </figure>
    );
}
