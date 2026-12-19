import classic from '@/images/rooms/classic-room.webp';
import courtyard from '@/images/rooms/courtyard-room.webp';
import garden from '@/images/rooms/garden-suite.webp';
import residence from '@/images/rooms/nagi-residence.webp';
import classicPlan from '@/images/plan/01-classic.webp';
import courtyardPlan from '@/images/plan/02-courtyard.webp';
import gardenPlan from '@/images/plan/03-garden.webp';
import residencePlan from '@/images/plan/04-residence.webp';

const inventory = [
    {
        number: '01',
        outdoorBath: false,
        summary: 'A window seat above a quiet street.',
        name: 'Classic Room',
        view: 'Street view',
        photo: classic,
        plan: classicPlan,
        marker: { left: '23%', top: '54%' },
        area: 24,
        guests: 2,
        bedding: 'Queen bed',
        description: 'A window seat above a quiet street in Kitahama. Soft morning light filters through linen.',
    },
    {
        number: '02',
        outdoorBath: false,
        summary: 'A quiet seat by the maple courtyard.',
        name: 'Courtyard Room',
        view: 'Maple view',
        photo: courtyard,
        plan: courtyardPlan,
        marker: { left: '67%', top: '38%' },
        area: 32,
        guests: 2,
        bedding: 'King bed',
        description: 'Wake to the maple beyond the wooden screens. A quiet seat by the window brings the courtyard a little closer.',
    },
    {
        number: '03',
        outdoorBath: true,
        summary: 'A private garden and a bath beneath the open sky.',
        name: 'Garden Suite',
        view: 'Private garden',
        photo: garden,
        plan: gardenPlan,
        marker: { left: '62.7%', top: '62%' },
        area: 54,
        guests: 2,
        bedding: 'King bed',
        description: 'A private garden, a bath beneath the open sky. Let the sound of water carry the afternoon away.',
    },
    {
        number: '04',
        outdoorBath: true,
        summary: 'Two floors overlooking a private Japanese garden.',
        name: 'Nagi Residence',
        view: 'Duplex & terrace',
        photo: residence,
        plan: residencePlan,
        marker: { left: '39.8%', top: '42%' },
        area: 96,
        guests: 4,
        bedding: '2 King beds',
        description: 'Across two floors, a private retreat above the city. Step outside to your own Japanese garden and open-air bath.',
    },
];

export const rooms = inventory.map(room => ({
    ...room,
    // Temporary detail crops until each room has a full photo set.
    gallery: [
        { photo: room.photo, caption: 'The room', scale: 1, origin: 'center' },
        { photo: room.photo, caption: 'Detail I', scale: 1.45, origin: 'left center' },
        { photo: room.photo, caption: 'Detail II', scale: 1.5, origin: 'right center' },
        { photo: room.photo, caption: 'Detail III', scale: 1.35, origin: 'center bottom' },
    ],
    details: `${room.area} m²   ·   ${room.guests} guests   ·   ${room.bedding}`,
}));
