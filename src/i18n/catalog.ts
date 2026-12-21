import { ca } from './ca';
import { es } from './es';
import { ja } from './ja';
import { en, type MessageKey, type Messages } from './en';

export const languages = { en: 'English', ja: '日本語', es: 'Español', ca: 'Català' };
export type Language = keyof typeof languages;
export const defaultLanguage: Language = 'en';

const locales = { en: 'en-GB', ja: 'ja-JP', es: 'es-ES', ca: 'ca-ES' };
// Each language can be filled independently. Missing messages fall back to English.
const overrides: Record<Language, Partial<Messages>> = {
    en: {},
    ja,
    es,
    ca,
};

export function createCatalog(language: Language, translations = overrides[language]) {
    const messages: Messages = { ...en };
    const translated = new Set<MessageKey>();
    for (const key of Object.keys(en) as MessageKey[]) {
        const value = translations?.[key];
        if (!value?.trim()) continue;
        messages[key] = value;
        translated.add(key);
    }
    const documentLanguage = translated.size ? language : defaultLanguage;
    const locale = locales[documentLanguage];
    const plural = new Intl.PluralRules(locale);
    const numbers = new Intl.NumberFormat(locale);
    const prices = new Intl.NumberFormat(locale, {
        style: 'currency', currency: 'JPY', currencyDisplay: 'narrowSymbol',
    });

    function count(value: number, unit: 'room' | 'adult' | 'night') {
        const other = { room: 'roomPlural', adult: 'adults', night: 'nights' } as const;
        const complete = translated.has(unit) && translated.has(other[unit]);
        const singular = complete ? plural.select(value) === 'one' : value === 1;
        const key = singular ? unit : other[unit];
        return (complete ? messages : en)[key].replace('{count}', numbers.format(value));
    }

    function date(iso: string, year = true) {
        return new Date(iso).toLocaleDateString(locale, {
            day: 'numeric', month: 'short', year: year ? 'numeric' : undefined, timeZone: 'UTC',
        });
    }

    return {
        messages, locale, count, date, yen: prices.format,
        // Keep English as the document language until translated copy exists.
        documentLanguage,
    };
}

export type Catalog = ReturnType<typeof createCatalog>;
const catalogs = new Map<Language, Catalog>();

export function getCatalog(language: Language) {
    let catalog = catalogs.get(language);
    if (!catalog) {
        catalog = createCatalog(language);
        catalogs.set(language, catalog);
    }
    return catalog;
}
