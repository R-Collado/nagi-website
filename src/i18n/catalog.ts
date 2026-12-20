import { ca } from './ca';
import { es } from './es';
import { ja } from './ja';
import { en, type Messages } from './en';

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
    const messages = { ...en, ...translations };
    const locale = locales[language];
    const plural = new Intl.PluralRules(locale);
    const numbers = new Intl.NumberFormat(locale);
    const prices = new Intl.NumberFormat(locale, {
        style: 'currency', currency: 'JPY', currencyDisplay: 'narrowSymbol',
    });

    function count(value: number, unit: 'room' | 'adult' | 'night') {
        const other = { room: 'roomPlural', adult: 'adults', night: 'nights' } as const;
        const form = translations[unit] && translations[other[unit]]
            ? plural.select(value)
            : value === 1 ? 'one' : 'other';
        const key = form === 'one' ? unit : other[unit];
        return messages[key].replace('{count}', numbers.format(value));
    }

    function date(iso: string, year = true) {
        return new Date(iso).toLocaleDateString(locale, {
            day: 'numeric', month: 'short', year: year ? 'numeric' : undefined, timeZone: 'UTC',
        });
    }

    return {
        messages, locale, count, date, yen: prices.format,
        // Keep English as the document language until translated copy exists.
        documentLanguage: Object.keys(translations).length ? language : defaultLanguage,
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
