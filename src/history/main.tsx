import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HistoryContent, type Language } from "./generated";
import "../styles.css";
import "./history.css";

const titles = { ko: "통합 개발기", en: "Integrated development history", ja: "統合開発記録" };
function HistoryPage() {
  const [lang, setLang] = useState<Language>("ko");
  useEffect(() => { document.documentElement.lang = lang; document.title = "LabelStudio — " + titles[lang]; }, [lang]);
  return <main className="history-page" lang={lang}>
    <header><p>LABELSTUDIO / DEVELOPMENT HISTORY</p><h1>{titles[lang]}</h1>
      <nav aria-label="Language"><button type="button" lang="ko" aria-pressed={lang === "ko"} onClick={() => setLang("ko")}>한국어</button><button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button><button type="button" lang="ja" aria-pressed={lang === "ja"} onClick={() => setLang("ja")}>日本語</button></nav>
    </header><HistoryContent lang={lang} />
  </main>;
}
const root = document.getElementById("root");
if (!root) throw new Error("History root missing");
createRoot(root).render(<HistoryPage />);
