import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import HeroCard, { HeroModal } from '../components/HeroCard';
import { heroes } from '../data/content';

export default function HeroesPage() {
  const { t } = useTranslation();
  const [selectedHero, setSelectedHero] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHeroes = heroes.filter(hero => {
    const name = hero.name.ru.toLowerCase() + ' ' + hero.name.en.toLowerCase();
    return name.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="section">
      <div className="container">
        <h2 className="section-title">{t('heroes.title')}</h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {t('heroes.description')}
        </p>

        {/* Search */}
        <div className="search-container">
          <div className="search-box" style={{ maxWidth: '500px', margin: '0 auto' }}>
            <input
              type="text"
              className="search-input"
              placeholder={t('search.placeholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="card-grid">
          {filteredHeroes.map((hero) => (
            <HeroCard 
              key={hero.id} 
              hero={hero} 
              onViewDetails={setSelectedHero}
            />
          ))}
        </div>

        {filteredHeroes.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: '2rem' }}>
            Ничего не найдено
          </p>
        )}
      </div>

      {selectedHero && <HeroModal hero={selectedHero} onClose={() => setSelectedHero(null)} />}
    </div>
  );
}
