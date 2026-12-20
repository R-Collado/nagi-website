import classicBedroom from '@/images/rooms/classic-room/01-bedroom.webp';
import classicBathroom from '@/images/rooms/classic-room/02-bathroom.webp';
import classicSeating from '@/images/rooms/classic-room/03-seating.webp';
import classicDetails from '@/images/rooms/classic-room/04-details.webp';
import courtyardBedroom from '@/images/rooms/courtyard-room/01-bedroom.webp';
import courtyardCourtyard from '@/images/rooms/courtyard-room/02-courtyard.webp';
import courtyardBathroom from '@/images/rooms/courtyard-room/03-bathroom.webp';
import courtyardDetails from '@/images/rooms/courtyard-room/04-details.webp';
import gardenBedroom from '@/images/rooms/garden-suite/01-bedroom.webp';
import gardenGarden from '@/images/rooms/garden-suite/02-garden.webp';
import gardenOutdoorBath from '@/images/rooms/garden-suite/03-outdoor-bath.webp';
import gardenLivingRoom from '@/images/rooms/garden-suite/04-living-room.webp';
import residenceBedroom from '@/images/rooms/nagi-residence/01-bedroom.webp';
import residenceLivingRoom from '@/images/rooms/nagi-residence/02-living-room.webp';
import residenceTerrace from '@/images/rooms/nagi-residence/03-terrace.webp';
import residenceOutdoorBath from '@/images/rooms/nagi-residence/04-outdoor-bath.webp';
import residenceDetails from '@/images/rooms/nagi-residence/05-details.webp';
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
        gallery: [
            { photo: classicBedroom, caption: 'Bedroom' },
            { photo: classicBathroom, caption: 'Bathroom' },
            { photo: classicSeating, caption: 'Window seat' },
            { photo: classicDetails, caption: 'Bedside lighting' },
        ],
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
        gallery: [
            { photo: courtyardBedroom, caption: 'Bedroom' },
            { photo: courtyardCourtyard, caption: 'Courtyard view' },
            { photo: courtyardBathroom, caption: 'Bathroom' },
            { photo: courtyardDetails, caption: 'Bed linens' },
        ],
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
        gallery: [
            { photo: gardenBedroom, caption: 'Bedroom' },
            { photo: gardenGarden, caption: 'Private garden' },
            { photo: gardenOutdoorBath, caption: 'Outdoor bath' },
            { photo: gardenLivingRoom, caption: 'Living room' },
        ],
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
        gallery: [
            { photo: residenceLivingRoom, caption: 'Living room' },
            { photo: residenceBedroom, caption: 'Bedroom' },
            { photo: residenceTerrace, caption: 'Terrace' },
            { photo: residenceOutdoorBath, caption: 'Outdoor bath' },
            { photo: residenceDetails, caption: 'Staircase' },
        ],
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
    photo: room.gallery[0].photo,
    details: `${room.area} m²   ·   ${room.guests} guests   ·   ${room.bedding}`,
}));
