import IntroFond from '../assets/Intro_Fond.png';
import Billet from "../assets/Billet.png";
import Barcode from "../assets/Barcode.png";
import './Intro.css';


// Section réalisée par Ernshca
export default function Intro() {
    return (
        <>
            {/* Image de fond */}
            <div className="intro">
                {/* <img className="intro__bg" src={IntroFond} alt="Intro Fond" /> */}

                {/* Titre de la page */}
                <section className='intro__title'>
                    <h1 className="title"> Véritum</h1>
                </section>

                {/* sous-titre de la page */}
                <section className='intro__subtitle'>
                    <h2 className='subtitle'><b>“La vérité sur vos tableaux”</b></h2>
                </section>

                {/* Carte de bienvenue */}
                <section className='intro__card'>
                    <h2 className='welcome__type'><b>Le Laisser-Passer</b></h2>
                    <h3 className='welcome__title'><b>Bienvenue chez Véritum</b></h3>
                    <p className='welcome__text'>Merci de votre visite. Votre billet tout inclus vous donne accès à quatre expériences autour des œuvres.</p>
                </section>

                {/* Billet Laisser-Passer de Véritum */}
                <div className="ticket">
                    <img className="ticket__body" src={Billet} alt="Corps du billet" />
                    <img className="ticket__stub" src={Barcode} alt="code à barres du billet" />
                </div>


            </div>


        </>


    );
}
