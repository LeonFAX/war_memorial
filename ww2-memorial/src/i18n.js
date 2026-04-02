import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: {
    translation: {
      nav: {
        home: "Главная",
        heroes: "Герои",
        letters: "Письма с фронта",
        events: "События",
        monuments: "Памятники",
        admin: "Админ-панель"
      },
      hero: {
        title: "Великая Отечественная война",
        subtitle: "1941-1945. Хроника мужества и героизма",
        tagline: "Помним. Гордимся. Чтим."
      },
      timeline: {
        title: "Хронология событий",
        description: "Интерактивная линия времени ключевых событий Великой Отечественной войны",
        year: "Год",
        event: "Событие"
      },
      map: {
        title: "Карта событий",
        description: "Движение линии фронта по территории Беларуси"
      },
      heroes: {
        title: "Биографии героев",
        description: "Истории мужества и подвига советских воинов",
        birth: "Годы жизни",
        rank: "Звание",
        biography: "Биография",
        feats: "Подвиги",
        awards: "Награды",
        viewMore: "Подробнее"
      },
      letters: {
        title: "Письма с фронта",
        description: "Подлинные письма солдат и офицеров своим близким",
        author: "Автор",
        date: "Дата",
        location: "Место",
        recipient: "Кому",
        readMore: "Читать полностью"
      },
      events: {
        title: "События войны",
        description: "Подробные статьи о ключевых битвах и операциях",
        date: "Дата",
        readArticle: "Читать статью"
      },
      monuments: {
        title: "Памятники",
        description: "Мемориалы и памятники героям Великой Отечественной войны",
        location: "Расположение",
        year: "Год открытия",
        viewOnMap: "Показать на карте"
      },
      search: {
        placeholder: "Поиск по сайту...",
        filterBy: "Фильтр по",
        all: "Все",
        dateFrom: "С даты",
        dateTo: "По дату"
      },
      footer: {
        about: "О проекте",
        aboutText: "Информационно-образовательный сайт о Великой Отечественной войне 1941-1945 годов",
        sections: "Разделы",
        contacts: "Контакты",
        copyright: "© 2024 Великая Отечественная война: хроника мужества и героизма"
      },
      common: {
        loading: "Загрузка...",
        error: "Ошибка",
        close: "Закрыть",
        back: "Назад",
        readMore: "Читать далее",
        showMore: "Показать ещё"
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        heroes: "Heroes",
        letters: "Letters from Front",
        events: "Events",
        monuments: "Monuments",
        admin: "Admin Panel"
      },
      hero: {
        title: "Great Patriotic War",
        subtitle: "1941-1945. Chronicle of Courage and Heroism",
        tagline: "We Remember. We Are Proud. We Honor."
      },
      timeline: {
        title: "Timeline of Events",
        description: "Interactive timeline of key events of the Great Patriotic War",
        year: "Year",
        event: "Event"
      },
      map: {
        title: "Event Map",
        description: "Front line movement across Belarus territory"
      },
      heroes: {
        title: "Heroes Biographies",
        description: "Stories of courage and feat of Soviet soldiers",
        birth: "Years of life",
        rank: "Rank",
        biography: "Biography",
        feats: "Feats",
        awards: "Awards",
        viewMore: "View More"
      },
      letters: {
        title: "Letters from Front",
        description: "Authentic letters from soldiers and officers to their loved ones",
        author: "Author",
        date: "Date",
        location: "Location",
        recipient: "To",
        readMore: "Read Full"
      },
      events: {
        title: "War Events",
        description: "Detailed articles about key battles and operations",
        date: "Date",
        readArticle: "Read Article"
      },
      monuments: {
        title: "Monuments",
        description: "Memorials and monuments to the heroes of the Great Patriotic War",
        location: "Location",
        year: "Year opened",
        viewOnMap: "Show on Map"
      },
      search: {
        placeholder: "Search site...",
        filterBy: "Filter by",
        all: "All",
        dateFrom: "From date",
        dateTo: "To date"
      },
      footer: {
        about: "About Project",
        aboutText: "Informational and educational site about the Great Patriotic War 1941-1945",
        sections: "Sections",
        contacts: "Contacts",
        copyright: "© 2024 Great Patriotic War: Chronicle of Courage and Heroism"
      },
      common: {
        loading: "Loading...",
        error: "Error",
        close: "Close",
        back: "Back",
        readMore: "Read More",
        showMore: "Show More"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
