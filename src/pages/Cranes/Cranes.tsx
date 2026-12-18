import { BigCard } from "../../components/Cards/card";
import { Headline1 } from "../../components/Headline/Headline";
import './Cranes.css';

function Cranes() {
    return (
        <>
            <title>Krane | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Baukrane, Schnellmontagekrane und Mobilkrane: Entdecken Sie das Kransortiment von Zorn Baukran mit Beratung, Verkauf und Vermietung in Oberösterreich." />

                <Headline1 text={"Krane"}></Headline1>
                <div className="cranes-container">

                    <BigCard link="/Krane/Baukrane" image="/Images/Cranes/ConstCranes/Baukran-optimized.webp" title="Baukrane" description=""></BigCard>

                    <BigCard link="/Krane/Schnelleinsatzkran" image="/Images/Cranes/QuickErectCranes/Schnellmontagekran.webp" title="Schnellmontagekrane" description=""></BigCard>

                    <BigCard link="/Krane/Mobilkran" image="/Images/Cranes/MobilCranes/Mobilkran.webp" title="Mobilkrane" description=""></BigCard>
                </div>


        </>
    );
}
export default Cranes;