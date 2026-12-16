import Intro from './Components/Intro';
import './App.css';
import './Components/scrollImage.css';
import ScrollImages from './Components/scrollImages';


export default function App() {
  return (
    <>

       {/* Mettre les fonctions les unes par dessus dans l'ordre qu'on veut le défilement vers le haut (Kelly) */}
      <ScrollImages />
      <Intro />
    </>
  );
}

