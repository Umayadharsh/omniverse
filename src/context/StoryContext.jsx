import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const StoryContext = createContext(null);

export function StoryProvider({ children }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [activatedDimensions, setActivatedDimensions] = useState([]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const activateDimension = useCallback((dimensionId) => {
    setActivatedDimensions((prev) =>
      prev.includes(dimensionId) ? prev : [...prev, dimensionId]
    );
  }, []);

  return (
    <StoryContext.Provider
      value={{
        act: 'act6',
        activatedDimensions,
        prefersReducedMotion,
        activateDimension,
      }}
    >
      {children}
    </StoryContext.Provider>
  );
}

export function useStory() {
  const ctx = useContext(StoryContext);
  if (!ctx) throw new Error('useStory must be used within StoryProvider');
  return ctx;
}
