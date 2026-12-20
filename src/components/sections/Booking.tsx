import { Message } from '@/i18n/Message';
import Image from 'next/image';
import courtyard from '@/images/booking/courtyard.webp';
import { BookingForm } from '@/components/sections/BookingForm';

export function Booking() {
    return (
        <section id="booking" aria-labelledby="booking-title" className="bg-night text-paper">
            <div data-scroll-reveal="" className="relative isolate grid min-h-80 place-items-center px-4 py-20 text-center lg:min-h-[36vw]">
                <Image
                    src={courtyard}
                    alt=""
                    fill
                    sizes="100vw"
                    className="-z-20 object-cover object-[60%_58%]"
                />
                <div className="absolute inset-0 -z-10 bg-black/45" />
                <h2 id="booking-title" className="font-serif text-heading font-light">
                    <Message id="welcome" emphasisClass="block" />
                </h2>
            </div>
            <div data-scroll-reveal="" className="mx-auto max-w-300 px-5 sm:px-12 lg:w-[87%] lg:px-0 xl:w-4/5">
                <BookingForm />
            </div>
        </section>
    );
}
