// src/hooks/useGoogleMapsLoader.js
import { useEffect, useRef, useState } from "react";

let googleMapsPromise = null; // ✅ global promise – ek hi script load hoga

function loadGoogleMapsScript(apiKey, libraries = []) {
  if (!apiKey) return Promise.reject(new Error("Google Maps API key missing"));

  // Agar pehle se loaded hai
  if (window.google?.maps) {
    return Promise.resolve(window.google);
  }

  // Agar promise already bana hua hai (dusra component bhi call kare)
  if (googleMapsPromise) {
    return googleMapsPromise;
  }

  const libs = libraries.length ? `&libraries=${libraries.join(",")}` : "";
  const src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}${libs}&v=weekly`;

  googleMapsPromise = new Promise((resolve, reject) => {
    // Check if script already present in DOM
    const existing = Array.from(document.getElementsByTagName("script")).find(
      (s) => s.src && s.src.includes("maps.googleapis.com/maps/api/js")
    );

    if (existing) {
      existing.addEventListener("load", () => resolve(window.google), {
        once: true,
      });
      existing.addEventListener("error", reject, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.defer = true;

    script.onload = () => resolve(window.google);
    script.onerror = (err) => reject(err);

    document.head.appendChild(script);
  });

  return googleMapsPromise;
}

export function GoogleMapsLoader(apiKey, libraries = []) {
  const [isLoaded, setIsLoaded] = useState(
    !!(window.google && window.google.maps)
  );
  const [error, setError] = useState(null);

  const loadCountRef = useRef(0);

  useEffect(() => {
    loadCountRef.current = loadCountRef.current + 1;
    console.log("GoogleMapsLoader called:", loadCountRef.current, "times");
  });

  useEffect(() => {
    if (!apiKey) {
      setError(new Error("API key missing"));
      return;
    }

    if (window.google?.maps) {
      setIsLoaded(true);
      return;
    }

    loadGoogleMapsScript(apiKey, libraries)
      .then(() => {
        setIsLoaded(true);
      })
      .catch((err) => {
        console.error("Google Maps load error:", err);
        setError(err);
      });
  }, []);

  return { isLoaded, error };
}
