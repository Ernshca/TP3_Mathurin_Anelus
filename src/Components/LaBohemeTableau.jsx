import HibiscusTableau from '../assets/HibiscusTableau.JPG';
import LaBoheme_Fleur from '../assets/LaBoheme_Fleur.png';
import LaBoheme_Grenade from '../assets/LaBoheme_Grenade.png';
import './LaBohemeTableau.css';

export default function LaBohemeTableau() {
    return (

        <section className="tableau">

            {/* Tableau La Bohème */}
            <div className="tableau__content">
                <div className="tableau__artwork-block">
                    <div className="tableau__artwork-wrapper">

                        {/* Cercle fleur (coin haut gauche) */}
                        <img className="tableau__fleur" src={LaBoheme_Fleur} alt="Cercle fleur d'hibiscus" />

                        {/* Cercle grenade (en bas à droite du tableau) */}
                        <img className="tableau__grenade" src={LaBoheme_Grenade} alt="Cercle Fruit grenade" />
                        
                        {/* image du tableau Hibiscus */}
                        <img className="tableau__artwork" src={HibiscusTableau} alt="Œuvre Hibiscus" />
                    </div>
                    <p className="tableau__caption"><b>Hibiscus, par La Bohème</b></p>
                </div>
            </div>

            <section className='tableau__card'>
                <p className='card__label'>01 / L'ŒUVRE</p>
                <h2 className='card__title'>Hibiscus</h2>
                <p className='card__text'>Inspiré par le Mois de l'histoire des Noirs, Hibiscus célèbre les racines haïtiennes et invite à ne pas réduire l'histoire des Noirs à la violence.</p>

                <div className='card__row'>
                    <span className='card__key'>ARTISTE</span>
                    <span className='card__value'>La Bohème</span>
                </div>
                <div className='card__row'>
                    <span className='card__key'>MÉDIUM</span>
                    <span className='card__value'>Acrylique et peinture à l'or 24 carats</span>
                </div>

                <p className='card__key card__key--section'>SYMBOLIQUE</p>
                <p className='card__text'>L'hibiscus évoque Haïti et les Caraïbes d'avant l'esclavage, tandis que le coton rappelle cette histoire. Une boucle d'oreille en or reprend la forme d'Haïti.</p>
            </section>



        </section>
    );
}
