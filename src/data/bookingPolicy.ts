import { checkInTime, checkOutTime } from './hotel';

export const flexibleHours = 48;
const experienceHours = 24;
const flexibleDeadline = `${checkInTime} JST two days before arrival`;
export const experienceCancellation = `You can cancel an additional experience free of charge up to ${experienceHours} hours before it begins.`;

export function cancellationDeadline(arrival: string) {
    const checkIn = Date.parse(`${arrival}T${checkInTime}:00+09:00`);
    return checkIn - flexibleHours * 3600000;
}

export const bookingPolicy = {
    title: 'Booking &',
    emphasis: 'cancellation policy.',
    link: 'Booking & cancellation policy',
    agreement: 'booking and cancellation terms',
    updated: '2026-12-21',
    question: 'What is your cancellation policy?',
    answer: `On a flexible rate, you can cancel free of charge until ${flexibleDeadline}. After that, we charge the first night’s room rate. Advance purchase rates are non-refundable.`,
    sections: [
        {
            id: 'confirmation',
            title: 'Reservations and confirmation',
            text: `Please check the dates, room, rate and extras on your confirmation. Check-in is from ${checkInTime} and check-out is by ${checkOutTime}. All times are in Japan Standard Time (JST).`,
        },
        {
            id: 'flexible',
            title: 'Flexible rates',
            text: `You can cancel free of charge until ${flexibleDeadline}. For later cancellations, we charge the first night’s room rate.`,
        },
        {
            id: 'advance',
            title: 'Advance purchase rates',
            text: 'You pay in full when you book. This rate is non-refundable.',
        },
        {
            id: 'changes',
            title: 'Cancellations and modifications',
            text: 'To change or cancel your stay, please contact our reservations team with your confirmation number. Changes depend on availability and the terms of your original rate.',
        },
        {
            id: 'departures',
            title: 'No-shows and early departures',
            text: 'If you do not arrive, we charge the full reservation amount. If you leave early, the terms of your original reservation still apply.',
        },
        {
            id: 'payment',
            title: 'Payment conditions',
            text: 'For flexible rates, please pay at the hotel. For advance purchase rates, payment is due in full when you book. All prices are in Japanese yen and include taxes and fees.',
        },
        {
            id: 'experiences',
            title: 'Additional services and experiences',
            text: `${experienceCancellation} Please contact reception to change or cancel an experience.`,
        },
    ],
} as const;

export type PolicySection = typeof bookingPolicy.sections[number]['id'];
