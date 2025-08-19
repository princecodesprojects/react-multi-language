import { useTranslation } from "react-i18next";

const languages = [
  { code: "en", lang: "English" },
  { code: "hi", lang: "Hindi" },
  { code: "fr", lang: "French" },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const changeLanguage = (languageCode) => {
    i18n.changeLanguage(languageCode);
  };
  return (
    <>
      <div className="flex gap-5 my-5">
        {languages.map((lan) => {
          return (
            <button
              className={`${
                lan.code === i18n.languages ? "bg-amber-400" : ""
              }border px-5 py-1 `}
              key={lan.code}
              onClick={() => changeLanguage(lan.code)}
            >
              {lan.lang}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default LanguageSelector;
