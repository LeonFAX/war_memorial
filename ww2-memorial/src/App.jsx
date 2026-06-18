import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import HeroesPage from './pages/HeroesPage';
import LettersPage from './pages/LettersPage';
import EventsPage from './pages/EventsPage';
import MonumentsPage from './pages/MonumentsPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <LanguageProvider>
        <Router>
          <div className="app">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/heroes" element={<HeroesPage />} />
                <Route path="/letters" element={<LettersPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/monuments" element={<MonumentsPage />} />
                <Route path="/admin" element={<AdminPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </LanguageProvider>
    </I18nextProvider>
  );
}
