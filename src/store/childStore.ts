import { create } from 'zustand';

export interface Child {
  _id: string;
  userId: string;
  name: string;
  schoolName?: string;
  class?: string;
}

interface ChildState {
  children: Child[];
  isLoading: boolean;
  error: string | null;
  fetchChildren: () => Promise<void>;
  addChild: (child: Partial<Child>) => Promise<void>;
}

export const useChildStore = create<ChildState>((set, get) => ({
  children: [],
  isLoading: false,
  error: null,

  fetchChildren: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/children');
      if (!res.ok) throw new Error('Failed to fetch children');
      const data = await res.json();
      set({ children: data.children });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  addChild: async (child) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/children', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(child),
      });
      if (!res.ok) throw new Error('Failed to add child');
      const data = await res.json();
      set({ children: [...get().children, data.child] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },
}));
