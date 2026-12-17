import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import LaBoheme_Lettre from '../assets/LaBoheme_Lettre.png';


import './LaBoheme.css';
export default function LaBoheme() {
    const container = useRef();

    useGSAP(() => {
        // animations GSAP 
    }, { scope: container });

    return (
        <div className="laboheme" ref={container}>

            <div className="laboheme__letter-box">
                <img
                    className="laboheme__letter-img" src={LaBoheme_Lettre} alt="Enveloppe bourgogne avec parchemin" />

                <div className="laboheme__text">
                    <p>
                        <b> "Vis comme tu peins, avec tes actions , pas avec tes pensées. Les
                            idées viendront. Les actions, elles, moulent votre histoire."
                            - La Bohème</b>

                    </p>
                </div>
            </div>













        </div>
    );
}