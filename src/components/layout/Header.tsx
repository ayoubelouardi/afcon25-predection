"use client";

import { useUserStore } from "@/store/useUserStore";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
    const { user } = useUserStore();
    const { language, setLanguage, t } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'ar' : 'en');
    };

    return (
        <header className="glass">
            <div className="header-container">
                <div className="logo">
                    🏆 {t.common.appName} <span className="beta-badge">BETA</span>
                </div>

                <div className="user-section">
                    <button
                        onClick={toggleLanguage}
                        className="lang-btn"
                        title="Switch Language"
                    >
                        {language === 'en' ? '🇸🇦' : '🇺🇸'}
                    </button>
                    {user && <span className="user-badge">{user.username}</span>}
                </div>
            </div>

            <style jsx>{`
        header {
          position: sticky;
          top: 0;
          z-index: 100;
          padding: var(--space-md) var(--space-lg);
          display: flex;
          justify-content: center;
          margin-bottom: var(--space-lg);
        }
        
        .header-container {
            width: 100%;
            max-width: 800px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
          font-family: var(--font-main);
          font-weight: 800;
          font-size: 1.5rem;
          color: var(--primary);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .beta-badge {
            background: var(--secondary);
            color: #000;
            font-size: 0.7rem;
            padding: 2px 6px;
            border-radius: 4px;
            font-weight: 700;
        }

        .user-section {
            display: flex;
            gap: var(--space-md);
            align-items: center;
        }
        
        .user-badge {
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--text-color);
        }

        .lang-btn {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            transition: transform 0.2s;
        }

        .lang-btn:hover {
            transform: scale(1.1);
        }
      `}</style>
        </header>
    );
}
