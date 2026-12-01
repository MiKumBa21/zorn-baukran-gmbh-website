import {Headline1} from "../../components/Headline/Headline";
import {InternLinkButton} from "../../components/Button/Button"
import "./Eurogru.css"

function Eurogru() {
    return (
        <div className="eurogru-container">
            <title>Eurogru | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Als offizieller Eurogru-Partner bietet Zorn Baukran Bau- und Schnellmontagekrane sowie persönliche Beratung in Ried im Traunkreis und Umgebung." />
            <Headline1 text='Eurogru - Partner' subtitle="Offizieller Partner von Eurogru"></Headline1>
            <section className="eurogru-text-container">
                <img src="/Images/Eurogru/Eurogru_Example.webp" alt="Eurogru Kran"/>
                <div>
                    <p>Als offizieller Partner von <strong><a href="https://www.eurogru.de/" target="_blank"
                                                              rel="noopener noreferrer">Eurogru</a></strong> bieten wir
                        das vollständige
                        Sortiment an Bau- und Schnellmontagekranen direkt an. Eurogru steht für
                        Qualität, Innovation und Zuverlässigkeit in der Kranbranche.
                    </p>
                    <a href="https://www.eurogru.de/" target="_blank" rel="noopener noreferrer">
                        <img src="/Images/Eurogru/eurogru_logo.webp" alt="Eurogru Logo" className="eurogru-image"/>
                    </a>
                </div>

                <InternLinkButton url="/Krane" text="Eurogru Krane ansehen →"/>
            </section>

        </div>
    );
}

export default Eurogru;

