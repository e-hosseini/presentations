import { Link } from 'react-router-dom';
import { SlidePreview } from '../components/SlidePreview';
import { usePageTitle } from '../hooks/usePageTitle';
import { presentations } from '../presentations';

export function Home() {
  usePageTitle();

  return (
    <main className="home">
      <header className="home-header">
        <p className="home-kicker">Presentations</p>
        <h1>Decks</h1>
      </header>

      <ul className="home-list">
        {presentations.map((presentation) => (
          <li key={presentation.slug}>
            <Link to={`/${presentation.slug}`} className="home-card">
              <SlidePreview Preview={presentation.Preview} />
              <div className="home-card-body">
                <h2>{presentation.title}</h2>
                <p>{presentation.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
