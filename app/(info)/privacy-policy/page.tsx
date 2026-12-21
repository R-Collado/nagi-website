import { ConceptPage } from '@/components/ui/ConceptPage';

export const metadata = { title: 'Privacy policy | NAGI Osaka' };

export default function PrivacyPolicy() {
    return (
        <ConceptPage title={<>Privacy <em>policy.</em></>}>
            <p>NAGI Osaka is a fictional hotel. Please use fictional guest details when trying the reservation demo.</p>
            <p>The demo uses the details you enter in your browser to show a sample confirmation. It does not send guest details to a hotel or booking service.</p>
            <p>If you start from the homepage, your dates and guest count appear in the reservation URL. Your browser may keep this URL in its history.</p>
            <p>Your browser remembers your language and room choices until you close this tab.</p>
        </ConceptPage>
    );
}
