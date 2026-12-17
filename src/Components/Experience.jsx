import Intro from './Intro';
import ScrollImages from './scrollImage';
import LaBoheme from './LaBoheme';
import LaBohemeTableau from './LaBohemeTableau';
import Ange from './ange';
import './Experience.css';

export default function Experience() {
  return (
    <main className="experience">

      {/* 1. Intro (bas de la page) | Ernshca */}
      <section className="floor">
        <Intro />
      </section>

      {/* 2. Tableau d'Arnold Böcklin (Kelly-Ann) */}
      <section className="floor">
        <ScrollImages />
      </section>

      {/* 3. La Bohème | Ernshca */}
      <section className="floor">
        <LaBoheme />
      </section>

      {/* 4. Tableau Hibiscus | Ernshca */}
      <section className="floor">
        <LaBohemeTableau />
      </section>

      {/* 5. L'ange déchu (Kelly-Ann), haut de la page */}
      <section className="floor">
        <Ange />
      </section>

    </main>
  );
}
