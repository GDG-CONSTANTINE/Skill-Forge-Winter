import { WorkshopCount } from "@/types/workshopCount";
import { create } from "zustand";

interface WorkshopState {
  workshopsCount: WorkshopCount[];
  setWorkshopsCount: (counts: WorkshopCount[]) => void;
  joinWorkshop: (workshopId: string) => void;
  fetchWorkshopsCount: () => Promise<void>;
  isLoading: boolean;
}

export const useWorkshopState = create<WorkshopState>((set, get) => ({
  workshopsCount: [],
  isLoading: false,
  setWorkshopsCount: (counts) => set({ workshopsCount: counts }),
  joinWorkshop: (workshopId) =>
    set((state) => {
      const alreadyTracked = state.workshopsCount.some(
        (count) => count.workshopId === workshopId
      );

      if (!alreadyTracked) {
        return {
          workshopsCount: [
            ...state.workshopsCount,
            {
              workshopId,
              count: 1,
            },
          ],
        };
      }

      return {
        workshopsCount: state.workshopsCount.map((count) =>
          count.workshopId === workshopId
            ? { ...count, count: count.count + 1 }
            : count
        ),
      };
    }),
  fetchWorkshopsCount: async () => {
    const { setWorkshopsCount } = get();
    set({ isLoading: true });

    try {
      const response = await fetch("/api/register", {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch workshop registrations");
      }

      const counts = await response.json();
      setWorkshopsCount(counts.data ?? []);
    } catch (error) {
      console.error("Workshop count fetch error:", error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
