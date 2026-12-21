import type { Language } from '@/i18n/catalog';

export type MenuText = { en: string } & Partial<Record<Language, string>>;

export type MenuSection = {
    label: MenuText;
    title: MenuText;
    items: {
        name: MenuText;
        description: MenuText;
        price: number;
        signature?: boolean;
    }[];
};
