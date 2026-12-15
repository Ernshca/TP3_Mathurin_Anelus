/* Partie réalisée par Kelly-Ann  */

// Importation du css
import "./scrollImage.css";

// Tableau de la mort qui joue du violon
export default function ScrollImages() {
  return (
    <>
      <div className="ContainerImages">
        <div className="Tableau1">
          <img src="/src/assets/la mort jouant du violon.jpg" alt="Autoportrait avec la mort jouant du violon d'Arnold Böcklin" />

        </div>

        <div className="ContainerParchemin">
          <div className="Texte1">
            <h1>Autoportrait avec la mort jouant du violon</h1>
          </div>

          <div className="info1">
            <h2>Un tableau d'Arnold Böcklin</h2>
          </div>
          <div className="info2">
            <h3>"c'est plus qu'un homme qui <strong>écoute</strong>, 
            c'est un homme qui sait.
            "</h3>
           


          </div>
          {/* <div className="Parchemin">
            <img src="/src/assets/Parchemin.jpg" alt="Fond de parchemin" />
          </div> */}
        </div>
      </div>

    </>


  );
}