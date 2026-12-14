import "./Home.css";
import {BigHeadline, Headline2} from "../../components/Headline/Headline";
import {InternLinkButton} from "../../components/Button/Button";
import {ImageCarousel} from "../../components/Carousel/carousel";

function Home() {
    return (<div>
            <title>Zorn Baukran GmbH | Baukrane in Ried im Traunkreis</title>
            <meta name="description"
                  content="Verkauf, Vermietung, Transport und Montage von Baukranen, Schnellmontagekranen und Mobilkranen. Persönliche Beratung in Ried im Traunkreis."/>
            <div className="HeadContainer">
                <div className="HeadContent">
                    <BigHeadline text={<>Zorn Baukran <br/> GmbH</>}/>
                    <div className="HeadActions">
                        <InternLinkButton url="/Krane" text="Unser Sortiment"/>
                        <InternLinkButton url="/Kontakt" text="Kontakt aufnehmen"/>
                    </div>
                </div>
                <div className="HeadImageLayer">
                    <img src="/Images/PXL_20261027_143801426.webp" alt="LKW" fetchPriority="high"/>
                </div>
            </div>
            <div className="ServicesContainer">
                <Headline2 text={"Unsere Leistungen"} subtitle={"Starker Partner - Starke Leistung"}/>
                <div className="ServicesListWrap">
                    <ul className="ServicesList">
                        <li>Besichtigung vor Ort</li>
                        <li>Kompetente Beratung bei der Auswahl des entsprechenden Kranes</li>
                        <li>An- und Abtransport des Baukranes samt Ballast und Zubehör</li>
                        <li>Errichtung des Unterbaues mit eigenem Material</li>
                        <li>Aufstellen des Baukranes</li>
                        <li>Genaue Einschulung in die Bedienung (Fernsteuerung,...)</li>
                        <li>Verleih von Kranketten, Ladegabeln, Betonsilos und Schuttmulden</li>
                        <li>Abbau des Kranes</li>
                        <li>Transporte werden mit eigenem Fahrzeug durchgeführt</li>
                    </ul>
                </div>
            </div>
            <div>
                <Headline2 text="Unsere Flotte" subtitle="Eindrücke aus den Einsätzen"/>
                <ImageCarousel/>
            </div>
        </div>


    )
        ;
}

export default Home;
