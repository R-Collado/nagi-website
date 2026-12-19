import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Hero } from '@/components/sections/Hero';
import { Hotel } from '@/components/sections/Hotel';
import { Rooms } from '@/components/sections/Rooms';
import { Dining } from '@/components/sections/Dining';
import { Wellness } from '@/components/sections/Wellness';
import { Location } from '@/components/sections/Location';
import { Booking } from '@/components/sections/Booking';

export default function Home() {
    return (
        <main>
            <ScrollReveal />
            <Hero />
            <Hotel />
            <Rooms />
            <Dining />
            <Wellness />
            <Location />
            <Booking />
        </main>
    );
}
