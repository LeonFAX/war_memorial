import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { events } from '../data/content';

export default function EventCard({ event, onViewDetails }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <div className="card">
      <img 
        src={event.image} 
        alt={event.title[currentLang] || event.title.ru}
        className="monument-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x200?text=Event';
        }}
      />
      
      <h3>{event.title[currentLang] || event.title.ru}</h3>
      
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
        {t('events.date')}: {event.date.start} - {event.date.end}
      </p>
      
      <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>
        {(event.summary[currentLang] || event.summary.ru).substring(0, 150)}...
      </p>
      
      <button 
        className="btn"
        style={{ marginTop: '1rem' }}
        onClick={() => onViewDetails(event)}
      >
        {t('events.readArticle')}
      </button>
    </div>
  );
}

export function EventModal({ event, onClose }) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  if (!event) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <img 
            src={event.image} 
            alt={event.title[currentLang] || event.title.ru}
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: 'var(--border-radius)' }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/800x400?text=Event';
            }}
          />
          
          <div className="article-meta">
            <strong>{event.title[currentLang] || event.title.ru}</strong>
            <p style={{ margin: '0.5rem 0 0' }}>
              {t('events.date')}: {event.date.start} - {event.date.end}
            </p>
          </div>
          
          <div className="article-content">
            {(event.content[currentLang] || event.content.ru).split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return <h4 key={index}>{paragraph.replace(/\*\*/g, '')}</h4>;
              }
              if (paragraph.startsWith('-')) {
                return <li key={index}>{paragraph.substring(1)}</li>;
              }
              if (paragraph.trim() === '') {
                return null;
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
