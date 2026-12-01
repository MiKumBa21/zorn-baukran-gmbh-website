import {HorizontalCard} from "../../components/Cards/card";
import {Headline1} from "../../components/Headline/Headline";
import cranesData from "../../data/cranes.json"

function UsedCranes() {
    return (
        <div>
            <title>Gebrauchte Krane | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Gebrauchte Krane von Zorn Baukran: Entdecken Sie verfügbare Modelle mit technischen Angaben und fragen Sie Preise direkt beim Team an." />
            <Headline1 text='Gebrauchte Krane' subtitle="Zu verkaufen sind:"></Headline1>

            {cranesData.usedCranes.map(crane => (
                <HorizontalCard key={crane.id} {...crane} showUsedCraneOptions/>
            ))}

            {/*LH 34K, 35K, 40K, 42K, 42K.1 Turmstück mit/ohne Betriebsauflage: jeweils mehrere Stück verfügbar*/}

        </div>
    );
}

export default UsedCranes;
