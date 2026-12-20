'use client';

import { useSyncExternalStore } from 'react';
import { rooms } from '@/data/rooms';

const key = 'nagi.room';
const listeners = new Set<() => void>();
let current: string | undefined;

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

export function selectedRoomIndex() {
    let number = current;
    if (!number) {
        try {
            number = sessionStorage.getItem(key) ?? undefined;
        } catch {
            // Storage is optional during client-side navigation.
        }
    }
    return Math.max(0, rooms.findIndex(room => room.number === number));
}

export function rememberRoom(number: string) {
    if (current === number) return;
    current = number;
    try {
        sessionStorage.setItem(key, number);
    } catch {
        // Keep the selection in memory when storage is unavailable.
    }
    listeners.forEach(listener => listener());
}

export function useSelectedRoomIndex() {
    return useSyncExternalStore(subscribe, selectedRoomIndex, () => 0);
}
