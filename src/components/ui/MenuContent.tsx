import type { Language } from '@/i18n/catalog';
import { useLanguage } from '@/data/language';
import { useEffect, useRef, useState } from 'react';
import type { VenueMenu } from '@/components/ui/DiningMenu';

function Signature({ legend = false }: { legend?: boolean }) {
    return (
        <svg aria-hidden="true" viewBox="-10 -10 20 20" fill="#c2a87e"
            className={legend ? 'mr-1 inline size-3 align-middle min-[901px]:mr-2 min-[901px]:size-3.5' : 'ml-[.24em] inline size-[.4em] align-baseline'}>
            <path d="M0 -10Q2 -2 10 0Q2 2 0 10Q-2 2 -10 0Q-2 -2 0 -10Z" />
        </svg>
    );
}

export function MenuContent({ menu, onClose }: { menu: VenueMenu; onClose: () => void }) {
    const { messages, language } = useLanguage();
    function localise(copy: { en: string } & Partial<Record<Language, string>>) {
        return copy[language]?.trim() || copy.en;
    }

    const headings = useRef<(HTMLHeadingElement | null)[]>([]);

    const header = useRef<HTMLDivElement>(null);
    const [activeRow, setActiveRow] = useState([0]);

    useEffect(() => {
        const bar = header.current;
        const dialog = bar?.closest('dialog');
        if (!bar || !dialog) return;

        function updateSection() {
            if (!dialog?.open || !bar) return;
            const bottom = bar.getBoundingClientRect().bottom;
            const readingLine = bottom + (dialog.clientHeight - bottom) * 0.25;
            const atEnd = dialog.scrollTop + dialog.clientHeight >= dialog.scrollHeight - 1;
            const tops = headings.current.map(heading => heading?.getBoundingClientRect().top ?? Infinity);
            let first = 0;
            tops.forEach((top, index) => {
                if ((atEnd || top <= readingLine) && top > tops[first] + 1) first = index;
            });
            // Highlight every heading aligned with the current row, including after a resize.
            const row = tops.flatMap((top, index) => Math.abs(top - tops[first]) < 2 ? [index] : []);
            setActiveRow(current => current.length === row.length && current[0] === first ? current : row);
        }

        const observer = new ResizeObserver(updateSection);
        observer.observe(bar);
        observer.observe(dialog);
        dialog.addEventListener('scroll', updateSection, { passive: true });
        return () => {
            observer.disconnect();
            dialog.removeEventListener('scroll', updateSection);
        };
    }, []);

    function jump(index: number) {
        const heading = headings.current[index];
        const dialog = heading?.closest('dialog');
        if (!heading || !dialog || !header.current) return;
        heading.focus({ preventScroll: true });
        dialog.scrollTop += heading.getBoundingClientRect().top - header.current.getBoundingClientRect().bottom - 16;
    }

    return (
        <div className="min-h-full text-sm">
            <button type="button" aria-label={messages.closeMenu} onClick={onClose}
                className="fixed top-px right-0 z-20 grid size-12 cursor-pointer place-items-center bg-(--menu-bg) min-[901px]:top-2 min-[901px]:right-[1%]">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" stroke="currentColor">
                    <path d="M2 2l16 16M2 18 18 2" />
                </svg>
            </button>
            <div className="mx-auto w-[88%] max-w-[570px] min-[901px]:w-[87%] min-[901px]:max-w-[1112px]">
                <div ref={header} className="sticky top-0 z-10 bg-(--menu-bg)">
                    <header className="py-[min(3dvh,30px)] text-center [@media(max-height:550px)]:py-1 [@media(max-height:550px)]:[&>:not(h2)]:hidden">
                        <span lang="ja" className="font-serif text-xl text-(--menu-kanji) min-[901px]:text-[23px]">{menu.kanji}</span>
                        <h2 className="mt-1 mb-2.5 font-serif text-[68px] leading-none font-light tracking-[-.02em] min-[901px]:text-[98px] [@media(max-height:550px)]:my-0 [@media(max-height:550px)]:text-[36px]!">{menu.name}</h2>
                        <p className="text-[10px] tracking-[.2em] text-(--menu-muted) uppercase">{messages[menu.title]}</p>
                    </header>
                    <nav aria-label={messages.menuSections} className="flex min-h-[50px] items-center justify-between gap-2 border-y border-(--menu-line) bg-(--menu-bg) min-[901px]:min-h-15 min-[901px]:pr-1">
                        <div className="hidden gap-[min(3vw,44px)] min-[901px]:flex">
                            {menu.sections.map(({ label }, index) => (
                                <button key={label.en} type="button" onClick={() => jump(index)} data-active={activeRow.includes(index) || undefined}
                                    aria-current={activeRow[0] === index ? 'location' : undefined}
                                    className="cursor-pointer underline-offset-5 hover:underline data-active:text-(--menu-accent) data-active:underline">{localise(label)}</button>
                            ))}
                        </div>
                        <select aria-label={messages.menuSections} className="h-11 min-w-0 cursor-pointer bg-(--menu-bg) text-[13px] text-(--menu-accent) underline underline-offset-4 min-[901px]:hidden"
                            value={activeRow[0]} onChange={event => jump(Number(event.target.value))}>
                            {menu.sections.map(({ label }, index) => <option key={label.en} value={index}>{localise(label)}</option>)}
                        </select>
                        <span className="shrink-0 text-[11px] text-(--menu-muted) min-[901px]:text-xs"><Signature legend />{messages[menu.signature]}</span>
                    </nav>
                </div>
                <div className="grid gap-x-[7%] min-[901px]:grid-cols-2">
                    {menu.sections.map(({ title, items }, index) => (
                        <section key={title.en} className={index === 2 ? 'col-span-full' : ''}>
                            <h3 ref={node => { headings.current[index] = node; }} tabIndex={-1}
                                className="mt-8 mb-3 font-serif text-[29px] leading-tight font-light italic outline-none min-[901px]:mt-12 min-[901px]:mb-4 min-[901px]:text-[39px]">
                                <span className="mr-4 align-middle font-sans text-[10px] tracking-[.2em] text-(--menu-accent) not-italic">0{index + 1}</span>
                                {localise(title)}
                            </h3>
                            <ul className={index === 2 ? 'grid gap-x-[7%] min-[901px]:grid-cols-2' : ''}>
                                {items.map(item => (
                                    <li key={item.name.en} className="border-t border-(--menu-line) py-[18px] min-[901px]:min-h-(--menu-row)">
                                        <div className="flex items-baseline justify-between gap-2.5">
                                            <h4 className="font-serif text-[26px] leading-[1.1] font-light tracking-[-.015em] min-[901px]:text-[clamp(25px,2.65vw,34px)]">
                                                {localise(item.name)}
                                                {item.signature && <><Signature /><span className="sr-only"> ({messages[menu.signature]})</span></>}
                                            </h4>
                                            <span className="shrink-0 text-[13px] min-[901px]:text-[15px]">{item.price}</span>
                                        </div>
                                        <p className="mt-2 text-[13px] leading-[1.6] text-balance text-(--menu-muted) min-[901px]:text-sm">{localise(item.description)}</p>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
                <footer className="border-t border-(--menu-line) py-8 text-center text-xs text-(--menu-muted)">
                    {messages.menuPrices}
                </footer>
            </div>
        </div>
    );
}
