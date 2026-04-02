import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { timelineEvents } from '../data/content';

export default function Timeline({ onEventSelect }) {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSliderChange = (index) => {
    setCurrentIndex(index);
    if (onEventSelect) {
      onEventSelect(timelineEvents[index]);
    }
  };

  const currentEvent = timelineEvents[currentIndex];
  const progress = ((currentIndex + 1) / timelineEvents.length) * 100;

  return (
    <div className="timeline-container">
      <h2 className="section-title">{t('timeline.title')}</h2>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
        {t('timeline.description')}
      </p>

      <div className="timeline-info">
        <div className="timeline-year">{currentEvent.year}</div>
        <div className="timeline-event">
          {currentEvent.title.ru || currentEvent.title.en}
        </div>
        <p style={{ marginTop: '1rem', color: 'var(--color-text-muted)' }}>
          {currentEvent.description.ru || currentEvent.description.en}
        </p>
      </div>

      <div className="timeline-slider">
        <div className="timeline-track">
          <div 
            className="timeline-progress" 
            style={{ width: `${progress}%` }}
          />
          
          {timelineEvents.map((event, index) => {
            const left = ((index + 0.5) / timelineEvents.length) * 100;
            return (
              <div
                key={index}
                className={`timeline-marker ${index === currentIndex ? 'active' : ''}`}
                style={{ left: `${left}%` }}
                onClick={() => handleSliderChange(index)}
                title={`${event.year}: ${event.title.ru}`}
              />
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
        <button
          className="btn btn-secondary"
          onClick={() => handleSliderChange(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
        >
          ← Назад
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => handleSliderChange(Math.min(timelineEvents.length - 1, currentIndex + 1))}
          disabled={currentIndex === timelineEvents.length - 1}
        >
          Вперёд →
        </button>
      </div>
    </div>
  );
}
