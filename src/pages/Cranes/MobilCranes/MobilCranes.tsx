import {HorizontalCard} from "../../../components/Cards/card";
import cranesData from '../../../data/cranes.json';
import {CraneCategoryPage} from '../../../components/CraneCategoryPage/CraneCategoryPage';

function MobilCranes() {
    return (
        <>
            <title>Mobilkrane | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Mobilkrane bei Zorn Baukran: Entdecken Sie Modelle und technische Datenblätter. Beratung zu Kauf und Vermietung in Ried im Traunkreis." />
            <CraneCategoryPage
                title="Mobilkrane"
                subtitle="Beweglich. Leistungsstark. Einsatzbereit."
                eyebrow="Flexibel heben"
                introTitle="Mobilkrane für vielseitige Einsätze"
                description="Wenn Lasten sicher und flexibel bewegt werden müssen: Unsere Mobilkrane unterstützen Ihre Hebeaufgaben auf der Baustelle und bei Montagearbeiten."
                imageSrc="/Images/Cranes/MobilCranes/Mobilkran1.webp"
                imageAlt="Mobilkran von Zorn Baukran bei einem Hebeeinsatz"
            >
                {cranesData.mobilCranes.map(crane => (
                    <HorizontalCard key={crane.id} {...crane} />
                ))}
            </CraneCategoryPage>
        </>
    );
}

export default MobilCranes;
