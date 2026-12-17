/* Partie réalisée par Kelly-Ann  */

// Importation du css et de l'animation de fondu (gsap)
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP);
import "./scrollImage.css";

// Tableau de la mort qui joue du violon et son parchemin
export default function ScrollImages() {  
    const container = useRef();
    const info2= useRef();

    // Apparition en fondu du poème du tableau d'Arnold Böcklin 
    useGSAP(() => {
        gsap.from(info2.current, {
            opacity: 0,
            duration: 3,
            delay: 5,
        });
    }, [container]);
 


  return (
    <>
      <div className="ContainerImages" ref={container}>
        

        <div className="ContainerParchemin" >
          

         

           <div className="poemeContainer"  >

            {/* Titre de la page */}
            <div className="Texte1" tabIndex="0">
            <h1>Autoportrait avec la mort jouant du violon</h1>
           </div>

            {/* Détails du tableau */}
           <div className="info1" tabIndex="0">
            <h2>Un tableau d'Arnold Böcklin <br />
            <br /><center>1872 - Huile sur toile</center> </h2>
           </div>

            {/* Poème qui analyse le tableau */}
           <div className="info2" ref={info2} tabIndex="0"> 
            <h3>«C'est plus qu'un homme qui écoute, 
             c'est un homme qui sait. <br />
             Chaque note joué le rapproche de sa fin. <br />
             Il entend, dans la musique, un destin tout tracé,<br />
             et voit mourir ses jours au creux des refrains. <br />
             La mort joue sa mélodie, dans un silence glacé. <br />
             Ce n'est plus qu'à ce fil qu'il doit sa vivacité. <br />
             Sous l'archet du violon, son futur semble scellé. <br />
             Tandis que chaque note l'approche éternellement de Morphée .»
             {/* Poème entièrement écrit de ma plume, pas d'IA :)*/}
             
          
            </h3>
           </div>
          


          </div>
          
        </div>
      </div>

    </>


  );
}