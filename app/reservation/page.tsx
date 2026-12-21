import { Suspense } from 'react';
import { Reservation } from './Reservation';

export const metadata = { title: 'Reserve a stay | NAGI Osaka', description: 'Try a sample reservation at NAGI Osaka. No booking or payment will be made.' };

export default function Page() {
    return <Suspense fallback={<p className="p-10">Preparing your stay…</p>}><Reservation /></Suspense>;
}
