"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Translation } from '@/i18n/types';
import { en } from '@/i18n/en';
import { ar } from '@/i18n/ar';

type Language = 'en' | 'ar';

interface LanguageContextType {
    language: Language;
    t: Translation;
    setLanguage: (lang: Language) => void;
    dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('afcon25_lang') as Language;
        if (saved && (saved === 'en' || saved === 'ar')) {
            setLanguage(saved);
            updateDocumentDir(saved);
        }
    }, []);

    const changeLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem('afcon25_lang', lang);
        updateDocumentDir(lang);
    };

    const updateDocumentDir = (lang: Language) => {
        const dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = lang;
    };

    const t = language === 'ar' ? ar : en;
    const dir = language === 'ar' ? 'rtl' : 'ltr';

    return (
        <LanguageContext.Provider value={{ language, t, setLanguage: changeLanguage, dir }}>
            {children}
        </LanguageContext.Provider>
    );
}

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
