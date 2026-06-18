import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/content';

export default function Footer() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>{t('footer.about')}</h4>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6' }}>
              {t('footer.aboutText')}
            </p>
          </div>
          
          <div className="footer-section">
            <h4>{t('footer.sections')}</h4>
            <ul>
              <li><Link to="/heroes">{t('nav.heroes')}</Link></li>
              <li><Link to="/letters">{t('nav.letters')}</Link></li>
              <li><Link to="/events">{t('nav.events')}</Link></li>
              <li><Link to="/monuments">{t('nav.monuments')}</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>{t('footer.contacts')}</h4>
            <ul>
              <li>Email: info@ww2memorial.com</li>
              <li>Телефон: +375 17 123-45-67</li>
              <li>Минск, Беларусь</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
