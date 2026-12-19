'use client';

import { useSyncExternalStore } from 'react';

export const languages = { en: 'English', ja: '日本語', es: 'Español', ca: 'Català' };
type Language = keyof typeof languages;
const key = 'nagi.language';
const listeners = new Set<() => void>();
let current: Language | undefined;

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

function isLanguage(value: string | null): value is Language {
    return value !== null && Object.hasOwn(languages, value);
}

function getLanguage(): Language {
    if (current) return current;
    try {
        const saved = sessionStorage.getItem(key);
        if (isLanguage(saved)) return saved;
    } catch {
        // Storage can be blocked in private browsing.
    }
    return 'en';
}

function setLanguage(code: string) {
    if (!isLanguage(code)) return;
    current = code;
    try {
        sessionStorage.setItem(key, code);
    } catch {
        // In-memory selection still works across client-side navigation.
    }
    listeners.forEach(listener => listener());
}

export function useLanguage() {
    const language = useSyncExternalStore<Language>(subscribe, getLanguage, () => 'en');
    return { language, setLanguage };
}
