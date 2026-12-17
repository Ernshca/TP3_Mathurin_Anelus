import IntroFond from '../assets/Intro_Fond.png';
import Billet from "../assets/Billet.png";
import Barcode from "../assets/Barcode.png";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP);
import './Intro.css';

// Page réalisée par Ernshca
export default function Intro() {


    const container = useRef();
    const ticketRef = useRef();
    const stubRef = useRef();
    const scrollTextRef = useRef();

    // Animation GSAP 01 : Fade in du billet de bienvenue
    useGSAP(() => {

        gsap.set(scrollTextRef.current, { opacity: 0, y: 15 });

        gsap.from(ticketRef.current, {
            opacity: 0,
            duration: 3,
            delay: 0.5,
        });
    }, [container]);

    // Animation GSAP 02 : La partie code barre du billet se détache du billet lorsqu'on clique dessus & rebond du texte
    function onTicketClick() {
        const tl = gsap.timeline();

        // 1. Détachement de la souche (billet déchiré)
        tl.to(stubRef.current, {
            x: 80,
            duration: 1,
            rotation: 8,
            ease: 'power2.inOut',
        });

        // 2. Apparition du texte "Défilez vers le haut"
        tl.to(scrollTextRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.inOut',
        });

        // 3. Animation de rebond (loop)
        tl.to(scrollTextRef.current, {
            y: -12,
            duration: 0.5,
            ease: 'power1.inOut',
            repeat: -1,
            yoyo: true
        });
    }


    return (
        <>
            {/* Image de fond */}
            <div className="intro" ref={container}>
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
                    <p className='welcome__text'>Merci de votre visite. Votre billet tout inclus vous donne accès à trois expériences autour des œuvres. Cliquez sur votre billet pour commencer votre visite.</p>
                </section>

                {/* Billet Laisser-Passer de Véritum */}
                <div className="ticket" ref={ticketRef} onClick={onTicketClick}>
                    <img className="ticket__body" src={Billet} alt="Corps du billet" />
                    <img className="ticket__stub" ref={stubRef} src={Barcode} alt="code à barres du billet" />
                </div>

                {/* Texte qui indique à l'utilisateur de faire défiler vers le haut pour continuer la visite */}
                <div className="scroll-text" ref={scrollTextRef}>
                    <p><b> ▲ Défilez vers le haut</b></p>
                </div>


            </div>


        </>


    );
}
