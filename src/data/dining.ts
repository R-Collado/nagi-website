import sumi from '@/images/dining/sumi.webp';
import yu from '@/images/dining/yu.webp';

export const venues = [
    {
        name: 'Sumi',
        type: 'Restaurant',
        photo: sumi,
        alt: 'A plated fish dish overlooking the courtyard pond',
        description: 'Seasonal ingredients, the warmth of charcoal and a table by the courtyard. Discover the flavours of Japan at their simplest.',
        hours: ['Lunch 11:30 – 14:30', 'Dinner 17:30 – 21:30'],
        action: 'View menu',
    },
    {
        name: 'Yū',
        type: 'Bar',
        photo: yu,
        alt: 'An amber cocktail on the softly lit wooden bar',
        description: 'Japanese whisky, seasonal cocktails and a quiet seat at the counter. Let the evening unfold at its own pace.',
        hours: ['18:00 – 00:00'],
        action: 'View drinks',
    },
];
