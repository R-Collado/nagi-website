'use client';

import Image, { type ImageProps } from 'next/image';
import { useLanguage } from '@/data/language';
import type { MessageKey } from '@/i18n/en';

export function LocalisedImage({ alt, ...props }: Omit<ImageProps, 'alt'> & { alt: MessageKey }) {
    const { messages } = useLanguage();
    return <Image {...props} alt={messages[alt]} />;
}
