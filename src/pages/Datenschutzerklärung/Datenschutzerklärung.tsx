
import './Datenschutzerklärung.css';
import { company } from "../../data/company.ts";
import { Headline1 } from "../../components/Headline/Headline.tsx";

function Datenschutzerklaerung() {
    return (
        <div className="datenschutzerklaerung">
            <title>Datenschutz | Zorn Baukran GmbH</title>
            <meta name="description"
                  content="Datenschutzerklärung der Zorn Baukran GmbH mit Informationen zur Verarbeitung personenbezogener Daten und zu Ihren Rechten." />
            <Headline1 text="Datenschutz" subtitle="Erklärung zur Informationspflicht"/>
            <div className="datenschutzerklaerung-container">
                <section>
                    <div className="datenschutzerklaerung-card">
                        <h3>Allgemein</h3>
                        <p>
                            In folgender Datenschutzerklärung informieren wir Sie über die wichtigsten Aspekte der
                            Datenverarbeitung im Rahmen unserer Webseite. Wir erheben und verarbeiten personenbezogene
                            Daten nur auf Grundlage der gesetzlichen Bestimmungen (Datenschutzgrundverordnung,
                            Telekommunikationsgesetz 2003).
                        </p>
                        <p>
                            Sobald Sie als Benutzer auf unsere Webseite zugreifen oder diese besuchen wird Ihre
                            IP-Adresse, Beginn sowie Beginn und Ende der Sitzung erfasst. Dies ist technisch bedingt und stellt
                            somit ein berechtigtes Interesse iSv Art 6 Abs 1 lit f DSGVO.
                        </p>
                    </div>

                    <div className="datenschutzerklaerung-card">
                        <h3>Kontakt mit uns</h3>
                        <p>
                            Wenn Sie uns per Email kontaktieren, dann werden die von Ihnen an uns übermittelten Daten
                            zwecks Bearbeitung Ihrer Anfrage oder für den Fall von weiteren Anschlussfragen für sechs Monate bei uns gespeichert.
                            Es erfolgt, ohne Ihre Einwilligung, keine Weitergabe Ihrer übermittelten Daten.
                        </p>
                    </div>

                    <div className="datenschutzerklaerung-card">
                        <h3>Cookies</h3>
                        <p>Unsere Website verwendet keine Cookies zu Analyse- oder Werbezwecken.</p>
                    </div>

                    <div className="datenschutzerklaerung-card">
                        <h3>Ihre Rechte als Betroffener</h3>
                        <p>
                            Sie als Betroffener haben bezüglich Ihrer Daten, welche bei uns gespeichert sind
                            grundsätzlich ein Recht auf:
                        </p>
                        <ul>
                            <li>Auskunft</li>
                            <li>Löschung der Daten</li>
                            <li>Berichtigung der Daten</li>
                            <li>Übertragbarkeit der Daten</li>
                            <li>Wiederruf und Widerspruch zur Datenverarbeitung</li>
                            <li>Einschränkung</li>
                        </ul>
                        <p>
                            Zuständige Aufsichtsbehörde ist die Österreichische Datenschutzbehörde,
                            Barichgasse 40–42, 1030 Wien, E-Mail: dsb@dsb.gv.at.
                        </p>
                        <p>
                            Wenn sie vermuten, dass im Zuge der Verarbeitung Ihrer Daten Verstöße gegen das
                            Datenschutzrecht passiert sind, so haben Sie die Möglichkeit sich bei uns oder der Datenschutzbehörde zu
                            beschweren.
                        </p>
                    </div>

                    <div className="datenschutzerklaerung-card">
                        <h3>Sie erreichen uns unter folgenden Kontaktdaten:</h3>
                        <p>
                            Webseitenbetreiber: {company.name}<br />
                            Telefonnummer: {company.phone} <br />
                            Email: {company.email}
                        </p>
                    </div>

                    <div className="datenschutzerklaerung-card">
                        <h3>Hosting (Cloudflare Pages)</h3>
                        <p>
                            Unsere Website wird über Cloudflare Pages bereitgestellt, einen Dienst der
                            Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA.
                            Beim Aufruf der Website verarbeitet Cloudflare technisch notwendige Daten,
                            insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Zugriffs, die
                            aufgerufene Adresse sowie Angaben zu Browser und Betriebssystem.
                        </p>
                        <p>
                            Die Verarbeitung dient der sicheren, schnellen und zuverlässigen
                            Bereitstellung der Website. Darin liegt unser berechtigtes Interesse
                            (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare ist für uns als
                            Auftragsverarbeiter auf Grundlage eines Auftragsverarbeitungsvertrags
                            (Art. 28 DSGVO) tätig.
                        </p>
                        <p>
                            Dabei können Daten in die USA und andere Drittländer übermittelt werden.
                            Übermittlungen in die USA stützen sich auf das EU-US Data Privacy Framework
                            (Art. 45 DSGVO), ergänzend sieht der Vertrag Standardvertragsklauseln vor.
                            Nähere Informationen finden Sie in der{" "}
                            <a href="https://www.cloudflare.com/privacypolicy/" target="_blank"
                               rel="noopener noreferrer">Datenschutzerklärung von Cloudflare</a>.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Datenschutzerklaerung;