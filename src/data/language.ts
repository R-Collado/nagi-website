'use client';

import { defaultLanguage, getCatalog, languages, type Language } from '@/i18n/catalog';
import { useSyncExternalStore } from 'react';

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

function browserLanguage(): Language {
    if (typeof navigator === 'undefined') return defaultLanguage;
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const locale of preferences) {
        const code = locale?.split('-')[0].toLowerCase();
        if (isLanguage(code)) return code;
    }
    return defaultLanguage;
}

function getLanguage(): Language {
    if (current) return current;
    try {
        const saved = sessionStorage.getItem(key);
        if (isLanguage(saved)) current = saved;
    } catch {
        // Storage can be blocked in private browsing.
    }
    current ??= browserLanguage();
    return current;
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
    const language = useSyncExternalStore<Language>(subscribe, getLanguage, () => defaultLanguage);
    return { language, setLanguage, ...getCatalog(language) };
}
