import Image from 'next/image';
import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import gallery from '@/images/hotel/gallery.webp';

export const metadata = { title: 'Room 404 | NAGI Osaka' };

export default function NotFound() {
    return (
        <main id="room-404" className="relative grid min-h-svh grid-rows-[auto_1fr] bg-night text-paper lg:grid-cols-[52%_48%] lg:grid-rows-1">
            <nav aria-label="Hotel" className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[5.5%] py-4 lg:px-[3.8%] lg:py-6">
                <Logo />
                <Link href="/reservation" className="inline-flex items-center gap-3 border border-paper/75 px-3 py-2 text-xs lg:gap-5 lg:px-5 lg:py-2.5 lg:text-sm">
                    Book a stay <ArrowUpRight className="size-4" />
                </Link>
            </nav>

            <div className="relative h-[min(95vw,44svh)] min-h-60 lg:col-start-2 lg:row-start-1 lg:h-auto">
                <Image src={gallery} alt="Sunlit wooden corridor beside the courtyard pond" fill preload
                    sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-b from-black/60 to-transparent to-40% lg:to-25%" />
            </div>

            <section className="flex flex-col px-[6.4%] pt-14 pb-7 lg:col-start-1 lg:row-start-1 lg:px-[13%] lg:pt-28">
                <div className="my-auto">
                    <p className="hero-fade flex items-center gap-4 text-[10px] tracking-[.18em] text-gold uppercase">
                        <svg aria-hidden="true" width="46" height="20" viewBox="0 0 46 20" fill="none" stroke="currentColor">
                            <circle cx="10" cy="10" r="9" />
                            <circle cx="10" cy="10" r="5.5" />
                            <path d="M19 10h26v5h-3v-3h-4v3h-3v-5M22 7v6m3-6v6" />
                        </svg>
                        Page not found
                    </p>
                    <h1 className="hero-fade [--stagger:160ms] mt-5 font-serif text-[min(18vw,6.5rem)] leading-none font-light lg:mt-8 lg:text-[8.6vw]">
                        Room <em>404.</em>
                    </h1>
                    <p className="mt-6 text-sm leading-relaxed text-paper/80 lg:mt-8 lg:text-base">
                        We couldn’t find the page you’re looking for.<br />
                        Let’s take you back to the hotel.
                    </p>
                    <div className="mt-10 flex flex-wrap items-center gap-5 text-sm lg:gap-8">
                        <Link href="/" className="relative flex min-h-12 w-[min(49vw,12rem)] items-center justify-center bg-cream pl-2 text-ink">
                            <span aria-hidden="true" className="absolute left-3 text-xl">←</span>Back to home
                        </Link>
                        <Link href="/rooms" className="inline-flex items-center gap-3 border-b pb-1">
                            View rooms <ArrowUpRight className="size-4" />
                        </Link>
                    </div>
                </div>
                <p className="flex items-center gap-4 pt-12 text-[9px] tracking-[.18em] text-paper/70 uppercase">
                    <span aria-hidden="true" className="text-xl text-gold">凪</span> Kitahama, Osaka
                </p>
            </section>
        </main>
    );
}
