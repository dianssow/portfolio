import { useEffect, useState } from "react";
import Portfolio from "./components/Portfolio";
import Spot from "./components/Spot";
import { translations } from "./data/translations";

function getInitialLanguage() {
  const lang= (navigator.language || "de").toLowerCase();
  if(lang.startsWith("fr")) return "fr"
  if(lang.startsWith("en")) return "en"
  return "de";
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang])

return (
  <>
    <Spot />
    <div className="relative z-10">
      <Portfolio t={t} lang={lang} setLang={setLang} />
    </div>
  </>
)
}