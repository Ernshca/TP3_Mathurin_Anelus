import IntroFond from '../assets/Intro_Fond.jpg';
import './Intro.css';

export default function Intro() {
  return (
    <div className="intro">
      <img className="intro__bg" src={IntroFond} alt="Intro Fond" />
    </div>
  );
}