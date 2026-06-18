import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { heroes } from '../data/content';

export default function HeroCard({ hero, onViewDetails }) {
  const { t, i18n } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);
  const currentLang = i18n.language;

  return (
    <div 
      className="card hero-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img 
        src={hero.image} 
        alt={hero.name[currentLang] || hero.name.ru}
        className="hero-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/150x150?text=Hero';
        }}
      />
      
      <h3 className="hero-name">
        {hero.name[currentLang] || hero.name.ru}
      </h3>
      
      <p className="hero-rank">
        {hero.rank[currentLang] || hero.rank.ru}
      </p>
      
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
        {t('heroes.birth')}: {hero.birthYear}-{hero.deathYear}
      </p>
      
      <div className="hero-awards">
        {hero.awards.slice(0, 4).map((award, index) => (
          <div 
            key={index} 
            className="award-badge"
            title={award[currentLang] || award.ru}
          >
            ★
          </div>
        ))}
      </div>
      
      <button 
        className="btn"
        style={{ marginTop: '1rem' }}
        onClick={() => onViewDetails(hero)}
      >
        {t('heroes.viewMore')}
      </button>
    </div>
  );
}

export function HeroModal({ hero, onClose }) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  if (!hero) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <img 
              src={hero.image} 
              alt={hero.name[currentLang] || hero.name.ru}
              style={{ width: '200px', height: '200px', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--color-accent)' }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/200x200?text=Hero';
              }}
            />
            
            <div style={{ flex: 1 }}>
              <h2>{hero.name[currentLang] || hero.name.ru}</h2>
              <p style={{ color: 'var(--color-primary)', fontWeight: '600' }}>
                {hero.rank[currentLang] || hero.rank.ru}
              </p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                {t('heroes.birth')}: {hero.birthYear}-{hero.deathYear}
              </p>
            </div>
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <h3>{t('heroes.biography')}</h3>
            <p>{hero.biography[currentLang] || hero.biography.ru}</p>
          </div>
          
          <div style={{ marginTop: '1.5rem' }}>
            <h3>{t('heroes.feats')}</h3>
            <p>{hero.feats[currentLang] || hero.feats.ru}</p>
          </div>
          
          <div style={{ marginTop: '1.5rem' }}>
            <h3>{t('heroes.awards')}</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {hero.awards.map((award, index) => (
                <li key={index} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--color-border)' }}>
                  • {award[currentLang] || award.ru}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
