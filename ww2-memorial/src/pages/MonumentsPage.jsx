import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import MonumentCard, { MonumentModal } from '../components/MonumentCard';
import InteractiveMap from '../components/InteractiveMap';
import { monuments } from '../data/content';

export default function MonumentsPage() {
  const { t } = useTranslation();
  const [selectedMonument, setSelectedMonument] = useState(null);
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="section">
      <div className="container">
        <h2 className="section-title">{t('monuments.title')}</h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {t('monuments.description')}
        </p>

        <button 
          className="btn"
          style={{ marginBottom: '2rem' }}
          onClick={() => setShowMap(!showMap)}
        >
          {showMap ? 'Скрыть карту' : 'Показать карту памятников'}
        </button>

        {showMap && (
          <div style={{ marginBottom: '2rem' }}>
            <InteractiveMap showMonuments={true} />
          </div>
        )}

        <div className="card-grid">
          {monuments.map((monument) => (
            <MonumentCard 
              key={monument.id} 
              monument={monument} 
              onViewDetails={setSelectedMonument}
            />
          ))}
        </div>
      </div>

      {selectedMonument && <MonumentModal monument={selectedMonument} onClose={() => setSelectedMonument(null)} />}
    </div>
  );
}
