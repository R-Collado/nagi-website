import sumi from '@/images/dining/sumi/02-sea-bass.webp';
import yu from '@/images/dining/yu/02-old-fashioned.webp';

export const venues = [
    {
        id: 'sumi' as const,
        name: 'Sumi',
        type: 'Restaurant',
        photo: sumi,
        alt: 'A plated fish dish overlooking the courtyard pond',
        description: 'Seasonal ingredients, the warmth of charcoal and a table by the courtyard. Discover the flavours of Japan at their simplest.',
        hours: [{ label: 'Lunch', time: '11:30 – 14:30' }, { label: 'Dinner', time: '17:30 – 21:30' }],
    },
    {
        id: 'yu' as const,
        name: 'Yū',
        type: 'Bar',
        photo: yu,
        alt: 'An amber cocktail on the softly lit wooden bar',
        description: 'Japanese whisky, seasonal cocktails and a quiet seat at the counter. Let the evening unfold at its own pace.',
        hours: [{ label: 'Bar', time: '18:00 – 00:00' }],
    },
];
