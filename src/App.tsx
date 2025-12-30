import { useState } from "react";
import Navigation from "./components/Navigation";
import HomePage from "./components/HomePage";

function App() {
  const [language, setLanguage] = useState<"EN" | "SK">("EN");

  const toggleLanguage = () => setLanguage(language === "EN" ? "SK" : "EN");

  return (
    <div className="w-full h-full min-h-screen min-w-full">
      <Navigation language={language} toggleLanguage={toggleLanguage} />

      {/* Main Content */}
      <HomePage language={language} />
    </div>
  );
}

export default App;
