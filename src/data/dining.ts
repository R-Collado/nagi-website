import { breakfastHours } from '@/data/hotel';
import sumi from '@/images/dining/sumi/02-sea-bass.webp';
import yu from '@/images/dining/yu/02-old-fashioned.webp';

export const venues = [
    {
        id: 'sumi',
        name: 'Sumi',
        type: 'restaurant',
        photo: sumi,
        alt: 'Grilled sea bass with citrus beside the courtyard pond',
        description: 'sumiIntro',
        hours: [
            { label: 'breakfastService', time: breakfastHours },
            { label: 'lunch', time: '11:30–14:30' },
            { label: 'dinner', time: '17:30–21:30' },
        ],
    },
    {
        id: 'yu',
        name: 'Yū',
        type: 'bar',
        photo: yu,
        alt: 'An Old Fashioned with orange peel at the Yū bar',
        description: 'yuIntro',
        hours: [{ label: 'bar', time: '18:00–00:00' }],
    },
] as const;
