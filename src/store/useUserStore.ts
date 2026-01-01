import { create } from 'zustand';
import { User } from '@/types';
import { getUser, saveUser } from '@/lib/db';

interface UserState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
    loadUser: (username: string) => Promise<void>;
    registerUser: (username: string, language: 'en' | 'ar') => Promise<void>;
    logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
    user: null,
    isLoading: false,
    error: null,

    loadUser: async (username: string) => {
        set({ isLoading: true, error: null });
        try {
            const user = await getUser(username);
            set({ user: user || null, isLoading: false });
        } catch (e: any) {
            set({ error: e.message, isLoading: false });
        }
    },

    registerUser: async (username: string, language: 'en' | 'ar') => {
        set({ isLoading: true, error: null });
        try {
            const newUser: User = {
                username,
                language,
                createdAt: Date.now(),
            };
            await saveUser(newUser);
            set({ user: newUser, isLoading: false });
        } catch (e: any) {
            set({ error: e.message, isLoading: false });
        }
    },

    logout: () => {
        set({ user: null });
    }
}));
