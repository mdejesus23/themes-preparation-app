import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const MIN_READING_SCALE = 0.8;
export const MAX_READING_SCALE = 1.6;
const STEP = 0.1;

const clamp = (value) => {
  const bounded = Math.min(MAX_READING_SCALE, Math.max(MIN_READING_SCALE, value));
  return Math.round(bounded * 10) / 10; // avoid 1.2000000000000002
};

// Text size for the Liturgy of the Hours reading page. Shared between the
// page (which applies it) and the header (which shows the A−/A+ control).
const useReadingSettingsStore = create(
  persist(
    (set) => ({
      readingScale: 1,
      increaseReadingScale: () =>
        set((state) => ({ readingScale: clamp(state.readingScale + STEP) })),
      decreaseReadingScale: () =>
        set((state) => ({ readingScale: clamp(state.readingScale - STEP) })),
      resetReadingScale: () => set({ readingScale: 1 }),
    }),
    { name: 'liturgy-reading-settings' },
  ),
);

export default useReadingSettingsStore;
