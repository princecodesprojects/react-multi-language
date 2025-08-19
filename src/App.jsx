import { useTranslation } from "react-i18next";
import "./App.css";
import LanguageSelector from "./components/LanguageSelector";

function App() {
  const { t } = useTranslation();
  return (
    <>
      <LanguageSelector />
      <div>
        <h1 className="text-red-500 text-4xl text-center py-10">
          {t("greeting")}
        </h1>
      </div>
    </>
  );
}

export default App;
