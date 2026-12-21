// Guest-facing times are local to Osaka (JST).
export const checkInHour = 15;
export const checkInTime = `${checkInHour}:00`;
export const checkOutTime = '11:00';
export const lateCheckOutTime = '14:00';
export const breakfastHours = '07:00–10:00';
export const breakfastPrice = 2000;
export const teaRitual = { minutes: 45, price: 4500 };
export const shiatsu = { minutes: 60, price: 14000 };
export const locationNote = 'Fictional hotel · No street address';
export const privateBathFAQ = [
    'Which rooms have a private outdoor bath?',
    'Only the Garden Suite and NAGI Residence have private outdoor baths. All guests are welcome to use the shared Japanese baths.',
] as const;
