'use client';

import { Fragment, useEffect } from 'react';
import { useLanguage } from '@/data/language';
import type { MessageKey } from './en';

export function DocumentLanguage() {
    const { documentLanguage } = useLanguage();
    useEffect(() => {
        document.documentElement.lang = documentLanguage;
    }, [documentLanguage]);
    return null;
}

// Keep word order, emphasis and intentional line breaks in the same message.
export function Message({ id, emphasisClass, breakClass }: { id: MessageKey; emphasisClass?: string; breakClass?: string }) {
    const { messages } = useLanguage();
    return messages[id].split('\n').map((line, index) => (
        <Fragment key={index}>
            {index > 0 && <br className={breakClass} />}
            {line.split('*').map((part, i) => i % 2
                ? <em key={i} className={emphasisClass}>{part}</em>
                : part)}
        </Fragment>
    ));
}
