import { useTranslation } from "react-i18next";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("siem_lang", lng);
  };

  const langs = ["ru", "en", "kz"];

  return (
    <div className="flex bg-bg-surface border border-border-glass rounded-full p-1">
      {langs.map((lang) => (
        <button
          key={lang}
          onClick={() => changeLanguage(lang)}
          className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all duration-300 ${
            i18n.language === lang
              ? "bg-accent-blue text-bg-deep shadow-[0_0_10px_var(--accent-blue)]"
              : "text-text-secondary hover:text-text-primary"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
};
