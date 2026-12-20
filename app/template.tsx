import { ViewTransition, type ReactNode } from 'react';

export default function PageTemplate({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter="page-lift" exit="page-out" update="none">
            {children}
        </ViewTransition>
    );
}
