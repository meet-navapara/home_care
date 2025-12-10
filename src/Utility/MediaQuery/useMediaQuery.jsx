import { useState, useEffect } from 'react';

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);

    // Define the handler
    const handleChange = (event) => setMatches(event.matches);

    // Add event listener
    mediaQueryList.addEventListener('change', handleChange);

    // Cleanup function to remove event listener
    return () => {
      mediaQueryList.removeEventListener('change', handleChange);
    };
  }, [query]);

  return matches;
};

export default useMediaQuery;