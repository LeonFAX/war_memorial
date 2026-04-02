import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import Timeline from '../components/Timeline';
import InteractiveMap from '../components/InteractiveMap';
import HeroCard, { HeroModal } from '../components/HeroCard';
import LetterCard, { LetterModal } from '../components/LetterCard';
import MonumentCard, { MonumentModal } from '../components/MonumentCard';
import EventCard, { EventModal } from '../components/EventCard';
import { heroes, letters, monuments, events, siteConfig } from '../data/content';

export default function HomePage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedHero, setSelectedHero] = useState(null);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [selectedMonument, setSelectedMonument] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleEventSelect = (event) => {
    setSelectedYear(event.year);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">{siteConfig.siteName[language]}</h1>
          <p className="hero-subtitle">{siteConfig.tagline[language]}</p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section">
        <div className="container">
          <Timeline onEventSelect={handleEventSelect} />
        </div>
      </section>

      {/* Map Section */}
      <section className="section" style={{ background: 'var(--color-bg-light)' }}>
        <div className="container">
          <h2 className="section-title">Карта событий</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--color-text-muted)' }}>
            Интерактивная карта с линией фронта по территории Беларуси
          </p>
          <InteractiveMap selectedYear={selectedYear} />
        </div>
      </section>

      {/* Heroes Preview */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('heroes.title')}</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {t('heroes.description')}
          </p>
          <div className="card-grid">
            {heroes.slice(0, 3).map((hero) => (
              <HeroCard 
                key={hero.id} 
                hero={hero} 
                onViewDetails={setSelectedHero}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Letters Preview */}
      <section className="section" style={{ background: 'var(--color-bg-light)' }}>
        <div className="container">
          <h2 className="section-title">{t('letters.title')}</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {t('letters.description')}
          </p>
          <div className="card-grid">
            {letters.map((letter) => (
              <LetterCard 
                key={letter.id} 
                letter={letter} 
                onViewDetails={setSelectedLetter}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Monuments Preview */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('monuments.title')}</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {t('monuments.description')}
          </p>
          <div className="card-grid">
            {monuments.slice(0, 3).map((monument) => (
              <MonumentCard 
                key={monument.id} 
                monument={monument} 
                onViewDetails={setSelectedMonument}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Events Preview */}
      <section className="section" style={{ background: 'var(--color-bg-light)' }}>
        <div className="container">
          <h2 className="section-title">{t('events.title')}</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {t('events.description')}
          </p>
          <div className="card-grid">
            {events.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                onViewDetails={setSelectedEvent}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      {selectedHero && <HeroModal hero={selectedHero} onClose={() => setSelectedHero(null)} />}
      {selectedLetter && <LetterModal letter={selectedLetter} onClose={() => setSelectedLetter(null)} />}
      {selectedMonument && <MonumentModal monument={selectedMonument} onClose={() => setSelectedMonument(null)} />}
      {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
    </div>
  );
}
