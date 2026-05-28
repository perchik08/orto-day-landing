import { createContext, useContext, useState } from 'react';
import { DEFAULT_CITY } from '../data/cities';

const CityContext = createContext(null);

export function CityProvider({ children }) {
  const [city, setCity] = useState(DEFAULT_CITY);

  return (
    <CityContext.Provider value={{ city, setCity }}>
      {children}
    </CityContext.Provider>
  );
}

export function useCity() {
  const ctx = useContext(CityContext);
  if (!ctx) throw new Error('useCity must be used within CityProvider');
  return ctx;
}
