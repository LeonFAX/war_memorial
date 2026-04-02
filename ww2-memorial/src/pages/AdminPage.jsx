import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function AdminPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('heroes');
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    date: '',
    image: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Функция добавления будет реализована с backend API');
    setFormData({ title: '', content: '', date: '', image: '' });
  };

  return (
    <div className="section">
      <div className="container">
        <h2 className="section-title">{t('nav.admin')}</h2>
        
        <div className="admin-panel">
          <div className="admin-nav">
            <button 
              className={`admin-tab ${activeTab === 'heroes' ? 'active' : ''}`}
              onClick={() => setActiveTab('heroes')}
            >
              Герои
            </button>
            <button 
              className={`admin-tab ${activeTab === 'letters' ? 'active' : ''}`}
              onClick={() => setActiveTab('letters')}
            >
              Письма
            </button>
            <button 
              className={`admin-tab ${activeTab === 'events' ? 'active' : ''}`}
              onClick={() => setActiveTab('events')}
            >
              События
            </button>
            <button 
              className={`admin-tab ${activeTab === 'monuments' ? 'active' : ''}`}
              onClick={() => setActiveTab('monuments')}
            >
              Памятники
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Заголовок / Название</label>
              <input
                type="text"
                className="form-input"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Дата</label>
              <input
                type="date"
                className="form-input"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">URL изображения</label>
              <input
                type="url"
                className="form-input"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Содержание</label>
              <textarea
                className="form-textarea"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows="6"
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn">Добавить</button>
              <button type="button" className="btn btn-secondary">Отмена</button>
            </div>
          </form>

          <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: 'var(--border-radius)' }}>
            <p style={{ margin: 0, color: '#856404' }}>
              <strong>Примечание:</strong> Админ-панель требует backend для полноценной работы. 
              Для реализации необходимо подключить базу данных (PostgreSQL/MongoDB) и API.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
