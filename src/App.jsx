import Intro from './Components/Intro';
import './App.css';
import './Components/scrollImage.css';
import ScrollImages from './Components/scrollImages';
import './Components/ange.css'; 
import Ange from './Components/ange';


export default function App() {
  return (
    <>

       {/* Mettre les fonctions les unes par dessus dans l'ordre qu'on veut le défilement vers le haut (Kelly) */}
       <Ange/>
      <ScrollImages />
      <Intro />
    </>
  );
}

