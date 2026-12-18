import cranesData from '../../../data/cranes.json';
import {HorizontalCard} from "../../../components/Cards/card";
import {CraneCategoryPage} from '../../../components/CraneCategoryPage/CraneCategoryPage';

function QuickErectCranes() {
    return (
        <>
            <title>Schnellmontagekrane | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Schnellmontagekrane von Zorn Baukran: Modelle, technische Daten und Beratung zu Verkauf und Vermietung in Ried im Traunkreis und Umgebung." />
            <CraneCategoryPage
                title="Schnellmontagekrane"
                subtitle="Kompakt transportiert. Schnell einsatzbereit."
                eyebrow="Eurogru DS-Serie"
                introTitle="Vom Transport direkt zum Einsatz"
                description="Kompakt, flexibel und hydraulisch schnell aufgebaut – ideal für wechselnde Baustellen und wenig Platz. Optimal für Dachdecker und Zimmermeister geeignet!"
                imageSrc="/Images/Cranes/QuickErectCranes/Schnellmontagekran1.webp"
                imageAlt="Eurogru Schnellmontagekran auf seinem kompakten Fahrwerk"
            >
                {cranesData.quickErectCranes.map(crane => (
                    <HorizontalCard key={crane.id} {...crane} />
                ))}
            </CraneCategoryPage>
        </>
    );
}

export default QuickErectCranes;
