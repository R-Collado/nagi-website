import classic from '@/images/rooms/classic-room.webp';
import courtyard from '@/images/rooms/courtyard-room.webp';
import garden from '@/images/rooms/garden-suite.webp';
import residence from '@/images/rooms/nagi-residence.webp';
import classicPlan from '@/images/plan/01-classic.webp';
import courtyardPlan from '@/images/plan/02-courtyard.webp';
import gardenPlan from '@/images/plan/03-garden.webp';
import residencePlan from '@/images/plan/04-residence.webp';

export const rooms = [
    {
        number: '01',
        name: 'Classic Room',
        view: 'Street view',
        photo: classic,
        plan: classicPlan,
        marker: { left: '23%', top: '54%' },
        details: '24 m²   ·   2 guests   ·   Queen bed',
        description: 'A window seat above a quiet street in Kitahama. Soft morning light filters through linen.',
    },
    {
        number: '02',
        name: 'Courtyard Room',
        view: 'Maple view',
        photo: courtyard,
        plan: courtyardPlan,
        marker: { left: '67%', top: '38%' },
        details: '32 m²   ·   2 guests   ·   King bed',
        description: 'Wake to the maple beyond the wooden screens. A quiet seat by the window brings the courtyard a little closer.',
    },
    {
        number: '03',
        name: 'Garden Suite',
        view: 'Private garden',
        photo: garden,
        plan: gardenPlan,
        marker: { left: '62.7%', top: '62%' },
        details: '54 m²   ·   2 guests   ·   King bed',
        description: 'A private garden, a bath beneath the open sky. Let the sound of water carry the afternoon away.',
    },
    {
        number: '04',
        name: 'Nagi Residence',
        view: 'Duplex & terrace',
        photo: residence,
        plan: residencePlan,
        marker: { left: '39.8%', top: '42%' },
        details: '96 m²   ·   4 guests   ·   2 King beds',
        description: 'Across two floors, a private retreat above the city. Step outside to your own Japanese garden and open-air bath.',
    },
];
