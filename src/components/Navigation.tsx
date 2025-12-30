import React from "react";

type NavigationProps = {
  language: "EN" | "SK";
  toggleLanguage: () => void;
};

const Navigation: React.FC<NavigationProps> = ({ language, toggleLanguage }) => (
  <nav className="bg-black shadow-md fixed top-0 left-0 w-full z-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        {/* Logo and Language Switch Button on the left */}
        <div className="flex items-center">
          <img
            src="/logo192.png" // Change this path to your logo if needed
            alt="Logo"
            className="h-8 w-8 mr-2"
          />
          <span className="text-lg font-bold text-gray-800 mr-4">Portfolio</span>
          <button
            onClick={toggleLanguage}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            aria-label="Switch language"
          >
            {language}
          </button>
        </div>
      </div>
    </div>
  </nav>
);

export default Navigation;
