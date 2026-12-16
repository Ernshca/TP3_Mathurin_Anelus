// Partie réalisée par Kelly-Ann

// Importation de GSAP et du css
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP);
import "./ange.css";

//Animations des ailes
export default function Ange() {
const contenant = useRef();
    const ailes = useRef();

    useGSAP (() => {
     gsap.to(ailes.current,{
      rotation: 12,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease:  'power2.inOut'
     });
    },[contenant]);


  
return(

<section className="contenantTableau" ref={contenant} >

    <div className="contenantImage">
    
        <div className="poemeContainer2">

        {/* Titre du tableau */}
        <div className="Titre" tabIndex="0">
        <h1>L'ange déchu</h1>
        </div>

        {/* Détails sur le tableau */}
        <div className="infoTableau1" tabIndex="0">
       Un tableau d'Alexandre Cabanel <br />
        <br /><center>1847- Huile sur toile</center>
        </div>

        {/* Poème qui analyse le tableau */}
        <div className="poeme" tabIndex="0"> 
            Il fut autrefois la fierté des cieux.<br />
            Mais devant l'ordre divin, son orgueil orgueilleux. <br />
            Par-delà son bras, ses yeux. <br />
            Une larme, le résultat de son destin silencieux. <br />
            Lui qui se croyait tout puissant, au-dessus, <br />
            réalisa qu'il nétait rien. <br />
            Par manque d'obéissance, il fut déchu. <br />
            Pour l'éternité, il n'a que sa rage d'avoir perdu. <br />
            {/* Poème sans ia, encore :) */}

          

        </div>
         {/* Les ailes qui seront animées */}
         <div className="ailesAnimation" ref={ailes}><p>
⢸⠈⢢⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡔⠁⡇<br />
⠈⡄⠀⠑⢤⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡠⠊⠀⢠⠁<br />
⠀⢸⢄⠀⠀⢸⠦⢄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡠⠴⡏⠀⠀⡠⡇⠀<br />
⠀⠘⡀⠁⠀⠈⣆⠀⠈⠑⠢⢄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡠⠔⠊⠁⠀⣰⠁⠀⠊⢀⠃⠀<br />
⠀⠀⠏⠀⠀⠸⡁⠈⠀⠀⠀⠠⠞⠁⠒⢄⡀⠀⠀⠀⠀⠀⠀⠀⢀⡠⠒⠈⠳⡄⠀⠀⠂⠁⢀⠇⠀⠐⠹⠀⠀<br />
⠀⠀⠈⢂⡄⡀⢨⠦⠄⣀⡀⠀⢱⠤⢀⣀⠈⢢⠀⠀⠀⠀⠀⡔⠁⣀⡀⠠⡎⠀⢀⣀⠠⠴⡇⢀⢠⡔⠁⠀⠀<br />
⠀⠀⠀⠘⡄⠀⠘⢦⡀⠀⠀⠀⠘⢤⣀⠀⠀⠀⢃⠀⠀⠀⡘⠀⠀⠀⣀⡤⠃⠀⠀⠀⢀⡤⠃⠀⢠⠃⠀⠀⠀<br />
⠀⠀⠀⠀⠈⠑⢢⠀⠀⣏⠉⠀⠉⠀⠧⣀⣀⡀⢸⠀⠀⠀⡇⢀⣀⣀⠸⡀⠈⠀⠉⣹⠁⠀⡄⠊⠁⠀⠀⠀⠀<br />
⠀⠀⠀⠀⠀⠀⠈⠐⠠⡄⠙⠍⣁⣀⠀⠈⢢⣀⠜⠀⠀⠀⠣⣀⡔⠁⠠⢀⣈⠩⠋⢠⠄⠂⠁⠀⠀⠀⠀⠀⠀<br />
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠒⠒⠂⠑⠐⠒⠁⠀⠀⠀⠀⠀⠀⠀⠈⠒⠂⠚⠐⠒⠒⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀</p></div>




        </div>
    </div>
</section>


)
}