import { ScrollHeader } from '@/components/layout/ScrollHeader';
import { Logo } from './Logo';
import { DesktopNav } from './DesktopNav';
import { BookLink } from './BookLink';
import { MobileMenu } from './MobileMenu';

export function Header() {
    return (
        <ScrollHeader>
            <div className="mx-auto grid max-w-360 grid-cols-[1fr_auto_1fr] items-center px-5 py-5 sm:px-12 lg:flex lg:justify-between lg:px-10 lg:py-6">
                <MobileMenu />
                <Logo />
                <div className="flex items-center gap-10 justify-self-end">
                    <DesktopNav />
                    <BookLink />
                </div>
            </div>
        </ScrollHeader>
    );
}
