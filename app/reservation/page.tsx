import { Suspense } from 'react';
import { Reservation } from './Reservation';

export const metadata = { title: 'Reserve a stay | NAGI Osaka' };

export default function Page() {
    return <Suspense fallback={<p className="p-10">Preparing your stay…</p>}><Reservation /></Suspense>;
}
