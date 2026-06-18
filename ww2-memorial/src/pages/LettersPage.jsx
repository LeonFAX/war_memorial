import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import LetterCard, { LetterModal } from '../components/LetterCard';
import { letters } from '../data/content';

export default function LettersPage() {
  const { t } = useTranslation();
  const [selectedLetter, setSelectedLetter] = useState(null);

  return (
    <div className="section">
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

      {selectedLetter && <LetterModal letter={selectedLetter} onClose={() => setSelectedLetter(null)} />}
    </div>
  );
}
