import { create } from 'zustand';

type ToastType = 'success' | 'error' | 'info';

export type ToastItem = {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
};

type ToastStore = {
  queue: ToastItem[];
  push: (item: Omit<ToastItem, 'id'>) => void;
  shift: () => void;
};

const makeId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const useToastStore = create<ToastStore>((set) => ({
  queue: [],
  push: (item) => {
    set((state) => ({
      queue: [...state.queue, { ...item, id: makeId() }],
    }));
  },
  shift: () => {
    set((state) => ({
      queue: state.queue.slice(1),
    }));
  },
}));
