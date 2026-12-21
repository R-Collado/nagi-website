import { en } from '@/i18n/en';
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
        summary: 'classicSummary' as const,
        name: 'Classic Room',
        view: 'Street view',
        gallery: [
            { photo: classicBedroom, caption: 'bedroom' as const },
            { photo: classicBathroom, caption: 'bathroom' as const },
            { photo: classicSeating, caption: 'windowSeat' as const },
            { photo: classicDetails, caption: 'bedsideLight' as const },
        ],
        plan: classicPlan,
        marker: { left: '23%', top: '54%' },
        area: 24,
        guests: 2,
        bedding: 'Queen-size bed',
        description: en.classicDescription,
    },
    {
        number: '02',
        outdoorBath: false,
        summary: 'courtyardSummary' as const,
        name: 'Courtyard Room',
        view: 'Maple courtyard',
        gallery: [
            { photo: courtyardBedroom, caption: 'bedroom' as const },
            { photo: courtyardCourtyard, caption: 'courtyardView' as const },
            { photo: courtyardBathroom, caption: 'bathroom' as const },
            { photo: courtyardDetails, caption: 'bedLinen' as const },
        ],
        plan: courtyardPlan,
        marker: { left: '67%', top: '38%' },
        area: 32,
        guests: 2,
        bedding: 'King-size bed',
        description: en.courtyardDescription,
    },
    {
        number: '03',
        outdoorBath: true,
        summary: 'gardenSummary' as const,
        name: 'Garden Suite',
        view: 'Private garden',
        gallery: [
            { photo: gardenBedroom, caption: 'bedroom' as const },
            { photo: gardenGarden, caption: 'gardenView' as const },
            { photo: gardenOutdoorBath, caption: 'privateOutdoorBath' as const },
            { photo: gardenLivingRoom, caption: 'livingRoom' as const },
        ],
        plan: gardenPlan,
        marker: { left: '62.7%', top: '62%' },
        area: 54,
        guests: 2,
        bedding: 'King-size bed',
        description: en.gardenDescription,
    },
    {
        number: '04',
        outdoorBath: true,
        summary: 'residenceSummary' as const,
        name: 'NAGI Residence',
        view: 'Private terrace',
        gallery: [
            { photo: residenceLivingRoom, caption: 'livingRoom' as const },
            { photo: residenceBedroom, caption: 'bedroom' as const },
            { photo: residenceTerrace, caption: 'terrace' as const },
            { photo: residenceOutdoorBath, caption: 'privateOutdoorBath' as const },
            { photo: residenceDetails, caption: 'staircase' as const },
        ],
        plan: residencePlan,
        marker: { left: '39.8%', top: '42%' },
        area: 96,
        guests: 4,
        bedding: 'Two king-size beds',
        description: en.residenceDescription,
    },
];

export const rooms = inventory.map(room => ({
    ...room,
    photo: room.gallery[0].photo,
    details: `${room.area} m²   ·   ${room.guests} guests   ·   ${room.bedding}`,
}));
