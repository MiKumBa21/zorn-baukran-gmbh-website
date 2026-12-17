import type {ReactNode} from 'react';
import {Headline1} from '../Headline/Headline';
import './CraneCategoryPage.css';

interface CraneCategoryPageProps {
    title: string;
    subtitle: string;
    eyebrow: string;
    introTitle: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    children: ReactNode;
}

export function CraneCategoryPage({
    title,
    subtitle,
    eyebrow,
    introTitle,
    description,
    imageSrc,
    imageAlt,
    children,
}: CraneCategoryPageProps) {
    return (
        <main className="crane-category-page">
            <Headline1 text={title} subtitle={subtitle} />

            <section className="crane-category-hero" aria-labelledby="crane-category-intro-title">
                <div className="crane-category-hero-copy">
                    <p className="crane-category-eyebrow">{eyebrow}</p>
                    <h2 id="crane-category-intro-title">{introTitle}</h2>
                    <p>{description}</p>
                    <a className="crane-category-cta" href="#crane-category-models">
                        Modelle entdecken <span aria-hidden="true">↓</span>
                    </a>
                </div>
                <figure className="crane-category-hero-image">
                    <img src={imageSrc} alt={imageAlt} fetchPriority="high" />
                </figure>
            </section>

            <section
                id="crane-category-models"
                className="crane-category-models"
                aria-labelledby="crane-category-models-title"
            >
                <div className="crane-category-section-heading">
                    <p className="crane-category-eyebrow">Die passende Größe für Ihr Projekt</p>
                    <h2 id="crane-category-models-title">Modelle und Leistungsdaten</h2>
                </div>
                {children}
            </section>
        </main>
    );
}
