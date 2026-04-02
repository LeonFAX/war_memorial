import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { letters } from '../data/content';

export default function LetterCard({ letter, onViewDetails }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <div className="card letter-card">
      <div className="letter-preview">
        <p className="letter-date">{letter.date}</p>
        <p className="letter-author">
          {t('letters.author')}: {letter.author[currentLang] || letter.author.ru}
        </p>
        <p style={{ marginTop: '1rem', fontStyle: 'italic', color: 'var(--color-text-muted)' }}>
          "{(letter.text[currentLang] || letter.text.ru).split('\n')[0]}"
        </p>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            {t('letters.location')}: {letter.location[currentLang] || letter.location.ru}
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            {t('letters.recipient')}: {letter.recipient[currentLang] || letter.recipient.ru}
          </p>
        </div>
        
        <button 
          className="btn"
          onClick={() => onViewDetails(letter)}
        >
          {t('letters.readMore')}
        </button>
      </div>
    </div>
  );
}

export function LetterModal({ letter, onClose }) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  if (!letter) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <div style={{ borderBottom: '2px solid var(--color-primary)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            <h2>{t('letters.author')}: {letter.author[currentLang] || letter.author.ru}</h2>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <span><strong>{t('letters.date')}:</strong> {letter.date}</span>
              <span><strong>{t('letters.location')}:</strong> {letter.location[currentLang] || letter.location.ru}</span>
              <span><strong>{t('letters.recipient')}:</strong> {letter.recipient[currentLang] || letter.recipient.ru}</span>
            </div>
          </div>
          
          <div 
            className="letter-preview"
            style={{ 
              fontFamily: "'Courier New', monospace", 
              background: '#fffef0', 
              padding: '2rem', 
              border: '1px solid var(--color-border)',
              whiteSpace: 'pre-wrap',
              lineHeight: '1.8'
            }}
          >
            {letter.text[currentLang] || letter.text.ru}
          </div>
          
          {letter.image && (
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                Оцифрованная копия письма:
              </p>
              <img 
                src={letter.image} 
                alt="Letter scan"
                style={{ maxWidth: '100%', borderRadius: 'var(--border-radius)', border: '1px solid var(--color-border)' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
