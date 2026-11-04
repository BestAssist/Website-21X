import { create } from "zustand";

interface AiChatWidgetState {
  isOpen: boolean;
  isHomeLiveDemoInView: boolean;
  /** New homepage: the widget waits until the visitor has scrolled past the hero. */
  isHomeHeroInView: boolean;
  closeWidget: () => void;
  openWidget: () => void;
  setHomeLiveDemoInView: (inView: boolean) => void;
  setHomeHeroInView: (inView: boolean) => void;
}

export const useAiChatWidgetStore = create<AiChatWidgetState>((set) => ({
  isOpen: true,
  isHomeLiveDemoInView: false,
  isHomeHeroInView: true,
  closeWidget: () => set({ isOpen: false }),
  openWidget: () => set({ isOpen: true }),
  setHomeLiveDemoInView: (inView) => set({ isHomeLiveDemoInView: inView }),
  setHomeHeroInView: (inView) => set({ isHomeHeroInView: inView }),
}));
