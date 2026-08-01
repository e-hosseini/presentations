import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import 'reveal.js/reveal.css';
import 'reveal.js/theme/white.css';
import './index.css';
import { Home } from './pages/Home';
import { PresentationPage } from './pages/PresentationPage';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

export function App() {
  return (
    <BrowserRouter basename={basename || undefined}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:slug" element={<PresentationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
