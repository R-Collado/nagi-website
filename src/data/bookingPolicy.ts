// The first arrival slot also anchors the provisional cancellation deadline.
export const checkInHour = 15;
export const flexibleHours = 48;
const experienceHours = 24;

export function cancellationDeadline(arrival: string) {
    const checkIn = Date.parse(`${arrival}T${checkInHour}:00:00+09:00`);
    return checkIn - flexibleHours * 3600000;
}

export const bookingPolicy = {
    title: 'Booking &',
    emphasis: 'cancellation policy.',
    link: 'Booking & cancellation policy',
    agreement: 'booking and cancellation terms',
    updated: '2026-12-20',
    question: 'What is your cancellation policy?',
    answer: `Cancellation conditions vary depending on your selected rate. Flexible reservations may be cancelled free of charge up to ${flexibleHours} hours before arrival. Advance purchase reservations are non-refundable.`,
    sections: [
        {
            id: 'confirmation',
            title: 'Reservations and confirmation',
            text: 'Your confirmation sets out your dates, room, rate and selected experiences. Please review these details and let us know if anything needs correcting.',
        },
        {
            id: 'flexible',
            title: 'Flexible rates',
            text: `You may cancel free of charge until ${flexibleHours} hours before check-in at ${checkInHour}:00 JST on your arrival date. After this deadline, the cancellation charge is the first night’s room rate.`,
        },
        {
            id: 'advance',
            title: 'Advance purchase rates',
            text: 'Full payment is required at the time of booking. Advance purchase reservations are non-refundable, even if cancelled well before arrival.',
        },
        {
            id: 'changes',
            title: 'Cancellations and modifications',
            text: 'To cancel or change your stay, please contact reservations with your confirmation number. Changes depend on availability and the conditions of your original rate. All deadlines use Japan Standard Time (JST).',
        },
        {
            id: 'departures',
            title: 'No-shows and early departures',
            text: 'If you do not arrive and have not cancelled, the full reservation amount is due. If you leave early, the conditions of your original reservation still apply.',
        },
        {
            id: 'payment',
            title: 'Payment conditions',
            text: 'Flexible rates are payable at the hotel. Advance purchase rates are payable in full when you book. All totals are shown in Japanese yen and include taxes and fees.',
        },
        {
            id: 'experiences',
            title: 'Additional services and experiences',
            text: `You may cancel an additional experience free of charge up to ${experienceHours} hours before its scheduled start. Please contact reception to change or cancel a service.`,
        },
    ],
} as const;

export type PolicySection = typeof bookingPolicy.sections[number]['id'];
