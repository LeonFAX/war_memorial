import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { monuments } from '../data/content';

export default function MonumentCard({ monument, onViewDetails }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <div className="card">
      <img 
        src={monument.image} 
        alt={monument.name[currentLang] || monument.name.ru}
        className="monument-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x200?text=Monument';
        }}
      />
      
      <h3>{monument.name[currentLang] || monument.name.ru}</h3>
      
      <div className="monument-location">
        <span>📍</span>
        <span>
          {monument.location.city[currentLang] || monument.location.city.ru}, 
          {monument.location.country[currentLang] || monument.location.country.ru}
        </span>
      </div>
      
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
        {t('monuments.year')}: {monument.year}
      </p>
      
      <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>
        {(monument.description[currentLang] || monument.description.ru).substring(0, 150)}...
      </p>
      
      <button 
        className="btn"
        style={{ marginTop: '1rem' }}
        onClick={() => onViewDetails(monument)}
      >
        {t('monuments.viewOnMap')}
      </button>
    </div>
  );
}

export function MonumentModal({ monument, onClose }) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  if (!monument) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <img 
            src={monument.image} 
            alt={monument.name[currentLang] || monument.name.ru}
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: 'var(--border-radius)' }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/800x400?text=Monument';
            }}
          />
          
          <h2 style={{ marginTop: '1.5rem' }}>{monument.name[currentLang] || monument.name.ru}</h2>
          
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '0.5rem', color: 'var(--color-text-muted)' }}>
            <span>
              <strong>📍 {t('monuments.location')}:</strong>{' '}
              {monument.location.city[currentLang] || monument.location.city.ru}, 
              {monument.location.country[currentLang] || monument.location.country.ru}
            </span>
            <span>
              <strong>{t('monuments.year')}:</strong> {monument.year}
            </span>
          </div>
          
          <div style={{ marginTop: '1.5rem' }}>
            <h3>О памятнике</h3>
            <p style={{ lineHeight: '1.8' }}>
              {monument.description[currentLang] || monument.description.ru}
            </p>
          </div>
          
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f5f5f5', borderRadius: 'var(--border-radius)' }}>
            <p style={{ margin: 0, fontWeight: '600' }}>
              Координаты: {monument.location.coordinates.lat.toFixed(4)}, {monument.location.coordinates.lng.toFixed(4)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
