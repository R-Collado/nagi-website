import { ConceptPage } from '@/components/ui/ConceptPage';

export const metadata = { title: 'Terms of use | NAGI Osaka' };

export default function TermsOfUse() {
    return (
        <ConceptPage title={<>Terms <em>of use.</em></>}>
            <p>NAGI Osaka is a fictional hotel. You’re welcome to explore the rooms, menus and reservation demo.</p>
            <p>Prices, availability, services and the hotel location are illustrative. Please don’t use them to make travel plans.</p>
            <p>Completing the demo creates a sample confirmation only. It does not reserve a room, take payment or send an email.</p>
        </ConceptPage>
    );
}
