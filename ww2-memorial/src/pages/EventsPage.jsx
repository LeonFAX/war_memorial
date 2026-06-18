import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import EventCard, { EventModal } from '../components/EventCard';
import { events } from '../data/content';

export default function EventsPage() {
  const { t } = useTranslation();
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="section">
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

      {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
    </div>
  );
}
