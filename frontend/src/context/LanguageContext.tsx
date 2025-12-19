"use client";
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'en' | 'fr' | 'ar';

interface LanguageContextType {
    language: Language;
    setLanguage: (l: Language) => void;
    t: (key: string) => string;
    dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const TRANSLATIONS: Record<Language, Record<string, string>> = {
    en: {
        // Navbar
        'nav.discover': 'Discover',
        'nav.shop': 'Shop Gear',
        'nav.community': 'Community',
        'nav.signin': 'Sign In',
        'nav.join': 'Become a Member',
        'nav.list': 'List Your Activity',
        'nav.activities': 'Find Activities',
        'nav.destinations': 'Destinations',
        'nav.academy': 'Academy',
        'nav.journal': 'Journal',

        // Hero
        'hero.title': 'The Premier Water Sports Marketplace in Morocco',
        'hero.subtitle': 'Book vetted kitesurf, surf, and wingfoil lessons directly from local pros.',
        'hero.cta': 'Check availability',
        'hero.search.sport': 'Search sport',
        'hero.search.location': 'Search location',
        'hero.search.date': 'Select date',
        'hero.premium': 'Premium Watersports',

        // Live Conditions
        'conditions.title': 'Live Conditions',
        'conditions.subtitle': "Updated hourly across Morocco's coast",
        'conditions.forecast': 'View forecast',
        'conditions.swipe': 'Swipe',

        // Explore By Sport
        'explore.title.1': 'Choose your',
        'explore.title.2': 'Discipline.',
        'explore.subtitle': 'Curated spots and certified teams for every riding style.',
        'explore.viewAll': 'View all sports',

        // Top Experiences
        'experiences.title.1': 'Signature',
        'experiences.title.2': 'Experiences',
        'experiences.viewCollection': 'View Collection',
        'experiences.featured': 'Featured',
        'experiences.noData': 'No experiences available at the moment.',

        // Trust Section
        'trust.title': 'Trusted Partners',
        'trust.partner': 'Looking to partner?',

        // Value Props
        'values.title': 'Adventure With Confidence',
        'values.1.title': 'Expert Local Guides',
        'values.1.desc': 'Curated experiences by certified professionals.',
        'values.2.title': 'Top Reviews & Support',
        'values.2.desc': 'Real user reviews and 24/7 support.',
        'values.3.title': 'Quality Assurance',
        'values.3.desc': 'Vetted providers and transparent policies.',
        'values.4.title': 'Eco-Friendly',
        'values.4.desc': 'Committed to sustainable adventures.',

        // Footer
        'footer.tagline': 'Authentic Experiences',
        'footer.newsletter.title': 'Stay in the Loop',
        'footer.newsletter.placeholder': 'Your email...',
        'footer.privacy': '*We respect your privacy.',
        'footer.platform': 'Platform',
        'footer.company': 'Company',
        'footer.rights': 'Nautical Sports Inc. All rights reserved.',
        'footer.terms': 'Terms',
        'footer.privacy_policy': 'Privacy',
    },
    fr: {
        // Navbar
        'nav.discover': 'Découvrir',
        'nav.shop': 'Boutique',
        'nav.community': 'Communauté',
        'nav.signin': 'Connexion',
        'nav.join': 'Devenir Membre',
        'nav.list': 'Référencer votre activité',
        'nav.activities': 'Trouver des activités',
        'nav.destinations': 'Destinations',
        'nav.academy': 'Académie',
        'nav.journal': 'Journal',

        // Hero
        'hero.title': 'La Première Place de Marché Nautique au Maroc',
        'hero.subtitle': 'Réservez des cours de kitesurf, surf et wingfoil directement auprès des pros locaux.',
        'hero.cta': 'Voir les disponibilités',
        'hero.search.sport': 'Chercher un sport',
        'hero.search.location': 'Chercher un lieu',
        'hero.search.date': 'Choisir une date',
        'hero.premium': 'Sports Nautiques Premium',

        // Live Conditions
        'conditions.title': 'Conditions en Direct',
        'conditions.subtitle': 'Mises à jour horaires sur la côte marocaine',
        'conditions.forecast': 'Voir les prévisions',
        'conditions.swipe': 'Glisser',

        // Explore By Sport
        'explore.title.1': 'Choisissez votre',
        'explore.title.2': 'Discipline.',
        'explore.subtitle': 'Spots sélectionnés et équipes certifiées pour tous les styles.',
        'explore.viewAll': 'Tous les sports',

        // Top Experiences
        'experiences.title.1': 'Expériences',
        'experiences.title.2': 'Signature',
        'experiences.viewCollection': 'Voir la Collection',
        'experiences.featured': 'En Vedette',
        'experiences.noData': 'Aucune expérience disponible pour le moment.',

        // Trust Section
        'trust.title': 'Partenaires de Confiance',
        'trust.partner': 'Devenir partenaire ?',

        // Value Props
        'values.title': 'L\'Aventure en Toute Confiance',
        'values.1.title': 'Guides Locaux Experts',
        'values.1.desc': 'Expériences sélectionnées par des professionnels certifiés.',
        'values.2.title': 'Avis & Support Top',
        'values.2.desc': 'Vrais avis utilisateurs et support 24/7.',
        'values.3.title': 'Assurance Qualité',
        'values.3.desc': 'Prestataires vérifiés et politiques transparentes.',
        'values.4.title': 'Éco-Responsable',
        'values.4.desc': 'Engagés pour des aventures durables.',

        // Footer
        'footer.tagline': 'Expériences Authentiques',
        'footer.newsletter.title': 'Restez informé',
        'footer.newsletter.placeholder': 'Votre email...',
        'footer.privacy': '*Nous respectons votre vie privée.',
        'footer.platform': 'Plateforme',
        'footer.company': 'Entreprise',
        'footer.rights': 'Nautical Sports Inc. Tous droits réservés.',
        'footer.terms': 'Conditions',
        'footer.privacy_policy': 'Confidentialité',
    },
    ar: {
        // Navbar
        'nav.discover': 'اكتشف',
        'nav.shop': 'المتجر',
        'nav.community': 'المجتمع',
        'nav.signin': 'تسجيل الدخول',
        'nav.join': 'كن عضوا',
        'nav.list': 'أضف نشاطك',
        'nav.activities': 'ابحث عن أنشطة',
        'nav.destinations': 'وجهات',
        'nav.academy': 'الأكاديمية',
        'nav.journal': 'المجلة',

        // Hero
        'hero.title': 'أول سوق للرياضات المائية في المغرب',
        'hero.subtitle': 'احجز دروس الكايت سورف وركوب الأمواج مباشرة من المحترفين المحليين.',
        'hero.cta': 'تحقق من التوفر',
        'hero.search.sport': 'ابحث عن رياضة',
        'hero.search.location': 'ابحث عن موقع',
        'hero.search.date': 'اختر التاريخ',
        'hero.premium': 'رياضات مائية مميزة',

        // Live Conditions
        'conditions.title': 'حالة الطقس المباشرة',
        'conditions.subtitle': 'تحديثات كل ساعة عبر السواحل المغربية',
        'conditions.forecast': 'توقعات الطقس',
        'conditions.swipe': 'اسحب',

        // Explore By Sport
        'explore.title.1': 'اختر',
        'explore.title.2': 'رياضتك.',
        'explore.subtitle': 'أماكن مختارة وفرق معتمدة لكل الأساليب.',
        'explore.viewAll': 'عرض كل الرياضات',

        // Top Experiences
        'experiences.title.1': 'تجارب',
        'experiences.title.2': 'مميزة',
        'experiences.viewCollection': 'عرض المجموعة',
        'experiences.featured': 'مختارة',
        'experiences.noData': 'لا توجد تجارب متاحة حاليا.',

        // Trust Section
        'trust.title': 'شركاء موثوقون',
        'trust.partner': 'هل تبحث عن شراكة؟',

        // Value Props
        'values.title': 'غامر بثقة',
        'values.1.title': 'أدلة محليون خبراء',
        'values.1.desc': 'تجارب منتقاة من قبل محترفين معتمدين.',
        'values.2.title': 'أفضل التقييمات والدعم',
        'values.2.desc': 'تقييمات حقيقية ودعم على مدار الساعة.',
        'values.3.title': 'ضمان الجودة',
        'values.3.desc': 'مقدمو خدمات تم التحقق منهم وسياسات شفافة.',
        'values.4.title': 'صديقة للبيئة',
        'values.4.desc': 'ملتزمون بمغامرات مستدامة.',

        // Footer
        'footer.tagline': 'تجارب أصيلة',
        'footer.newsletter.title': 'ابق على اطلاع',
        'footer.newsletter.placeholder': 'بريدك الإلكتروني...',
        'footer.privacy': '*نحن نحترم خصوصيتك.',
        'footer.platform': 'المنصة',
        'footer.company': 'الشركة',
        'footer.rights': 'Nautical Sports Inc. جميع الحقوق محفوظة.',
        'footer.terms': 'الشروط',
        'footer.privacy_policy': 'الخصوصية',
    }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    useEffect(() => {
        const saved = localStorage.getItem('language') as Language;
        if (saved && ['en', 'fr', 'ar'].includes(saved)) setLanguage(saved);
    }, []);

    const handleSetLanguage = (l: Language) => {
        setLanguage(l);
        localStorage.setItem('language', l);
        document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = l;
    };

    const t = (key: string) => {
        return TRANSLATIONS[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, dir: language === 'ar' ? 'rtl' : 'ltr' }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within LanguageProvider');
    return context;
}
