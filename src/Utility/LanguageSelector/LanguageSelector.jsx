import React, { useEffect } from "react";

const LanguageSelector = () => {
  // Handle language change from the dropdown
  const handleLanguageChange = (e) => {
    const selectedLanguage = e.target.value;
    const googleCombo = document.querySelector(".goog-te-combo");
    if (googleCombo) {
      googleCombo.value = selectedLanguage;
      googleCombo.dispatchEvent(new Event("change"));
    }
    const initializeGoogleTranslate = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            layout:
              window.google.translate.TranslateElement.InlineLayout.HORIZONTAL,
          },
          "google_translate_element"
        );
      }
    };

    const loadGoogleTranslateScript = () => {
      if (!document.querySelector("#google-translate-script")) {
        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src =
          "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      } else {
        // Re-initialize manually when navigating
        setTimeout(() => {
          initializeGoogleTranslate();
        }, 1000);
      }
    };

    // Global init callback
    window.googleTranslateElementInit = () => {
      initializeGoogleTranslate();
    };

    loadGoogleTranslateScript();

    return () => {
      window.googleTranslateElementInit = null;
    };
  };

  return (
    <>
      {/* Hidden div for Google Translate widget */}
      <div id="google_translate_element"></div>

      {/* Your select dropdown */}
      <select
        name="language"
        className="form-select border p-2 rounded"
        onChange={handleLanguageChange}
        defaultValue="en"
      >
        <option value="en">English</option>
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
      </select>
    </>
  );
};

export default LanguageSelector;
