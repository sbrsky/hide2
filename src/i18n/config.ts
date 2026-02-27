import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "app": {
                "title": "HIDE",
                "description": "Premium coliving in Riga"
            },
            "nav": {
                "residences": "Residences",
                "community": "Community",
                "about": "About Us",
                "login": "Log In",
                "join": "Join Us"
            },
            "hero": {
                "title": "Elevate Your Living Experience",
                "subtitle": "Discover premium coliving spaces designed for the modern professional. Curated interiors, exceptional amenities.",
                "searchButton": "Search",
                "typePlaceholder": "Flat Type",
                "datePlaceholder": "Move-in Date"
            },
            "home": {
                "browseType": "Browse by Flat Type",
                "viewAll": "View all types",
                "exploreSpace": "Explore the Space Before You Arrive",
                "exploreDesc": "Take a virtual tour of our architecturally distinct buildings. View floor plans, check availability in real-time.",
                "virtualTour": "360° Virtual Tours",
                "preciseMeasurements": "Precise Measurements",
                "launchMap": "Launch Interactive Map"
            },
            "search": {
                "availableUnits": "Available Units",
                "filters": "Filters",
                "bookNow": "Book Now",
                "compare": "Compare Units"
            },
            "checkout": {
                "title": "Checkout",
                "guestDetails": "Guest Details",
                "terms": "Terms & Conditions",
                "payment": "Payment",
                "summary": "Order Summary"
            }
        }
    },
    ru: {
        translation: {
            "app": {
                "title": "HIDE",
                "description": "Премиальный коливинг в Риге"
            },
            "nav": {
                "residences": "Резиденции",
                "community": "Сообщество",
                "about": "О нас",
                "login": "Войти",
                "join": "Присоединиться"
            },
            "hero": {
                "title": "Новый уровень жизни",
                "subtitle": "Откройте для себя премиальные коливинги для современных профессионалов. Уникальные интерьеры и безупречный сервис.",
                "searchButton": "Поиск",
                "typePlaceholder": "Тип квартиры",
                "datePlaceholder": "Дата заезда"
            },
            "home": {
                "browseType": "Выберите тип квартиры",
                "viewAll": "Смотреть все тиpes",
                "exploreSpace": "Изучите пространство до приезда",
                "exploreDesc": "Прогуляйтесь по нашим зданиям с архитектурным стилем. Смотрите планировки, проверяйте доступность.",
                "virtualTour": "Виртуальный тур 360°",
                "preciseMeasurements": "Точные измерения",
                "launchMap": "Отрыть интерактивную карту"
            },
            "search": {
                "availableUnits": "Свободные квартиры",
                "filters": "Фильтры",
                "bookNow": "Бронировать",
                "compare": "Сравнить"
            },
            "checkout": {
                "title": "Оформление",
                "guestDetails": "Данные гостя",
                "terms": "Правила и условия",
                "payment": "Оплата",
                "summary": "Ваш заказ"
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
