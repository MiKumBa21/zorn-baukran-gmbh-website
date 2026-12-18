import {HorizontalCard} from '../../../components/Cards/card';
import cranesData from '../../../data/cranes.json';
import {CraneCategoryPage} from '../../../components/CraneCategoryPage/CraneCategoryPage';

function ConstCranes() {
    return (
        <>
            <title>Baukrane | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Baukrane von Zorn Baukran: Modelle, technische Datenblätter und Beratung zu Verkauf und Vermietung in Ried im Traunkreis und Umgebung." />
            <CraneCategoryPage
                title="Baukrane"
                subtitle="Zuverlässige Leistung für jede Baustelle."
                eyebrow="Für jedes Bauvorhaben"
                introTitle="Der passende Baukran für Ihr Projekt"
                description="Von der Beratung über den Transport bis zur Montage: Wir finden den passenden Baukran für Ihren Einsatz und begleiten Sie zuverlässig auf der Baustelle."
                imageSrc="/Images/Cranes/ConstCranes/Baukran1.webp"
                imageAlt="Baukran von Zorn Baukran auf einer Baustelle"
            >
                {cranesData.constCranes.map(crane => (
                    <HorizontalCard key={crane.id} {...crane} />
                ))}
            </CraneCategoryPage>
        </>
    );
}

export default ConstCranes;
