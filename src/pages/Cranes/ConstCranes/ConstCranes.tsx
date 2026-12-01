import {Headline1} from '../../../components/Headline/Headline';
import {HorizontalCard} from '../../../components/Cards/card';
import cranesData from '../../../data/cranes.json';

function ConstCranes() {
    return (
        <div>
            <title>Baukrane | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Baukrane von Zorn Baukran: Modelle, technische Datenblätter und Beratung zu Verkauf und Vermietung in Ried im Traunkreis und Umgebung." />
            <Headline1 text='Baukrane'/>

            {cranesData.constCranes.map(crane => (
                <HorizontalCard key={crane.id} {...crane} />
            ))}

        </div>
    );
}

export default ConstCranes;