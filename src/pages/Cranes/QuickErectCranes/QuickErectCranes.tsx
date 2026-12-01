import {Headline1} from "../../../components/Headline/Headline";
import cranesData from '../../../data/cranes.json';
import {HorizontalCard} from "../../../components/Cards/card";

function QuickErectCranes() {
    return (
        <div>
            <title>Schnellmontagekrane | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Schnellmontagekrane von Zorn Baukran: Modelle, technische Daten und Beratung zu Verkauf und Vermietung in Ried im Traunkreis und Umgebung." />
            <Headline1 text={"Schnellmontagekrane"}></Headline1>

            {cranesData.quickErectCranes.map(crane => (
                <HorizontalCard key={crane.id} {...crane} />
            ))}

        </div>

    );
}

export default QuickErectCranes;