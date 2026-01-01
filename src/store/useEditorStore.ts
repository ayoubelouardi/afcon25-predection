import { create } from 'zustand';
import { Prediction, MatchPrediction } from '@/types';
import { savePrediction } from '@/lib/db';
import { getNextRoundMatches } from '@/utils/bracket';

interface EditorState {
    currentPrediction: Prediction | null;
    isDirty: boolean;
    isSaving: boolean;
    error: string | null;

    init: (prediction: Prediction) => void;
    updateMatch: (matchId: string, data: MatchPrediction) => void;
    save: () => Promise<void>;
    lock: () => Promise<void>;
    reset: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
    currentPrediction: null,
    isDirty: false,
    isSaving: false,
    error: null,

    init: (prediction: Prediction) => {
        set({ currentPrediction: prediction, isDirty: false, error: null });
    },

    updateMatch: (matchId: string, data: MatchPrediction) => {
        const { currentPrediction } = get();
        if (!currentPrediction) return;

        if (currentPrediction.isLocked) return;

        const updatedMatches = {
            ...currentPrediction.matches,
            [matchId]: data,
        };

        set({
            currentPrediction: {
                ...currentPrediction,
                matches: updatedMatches,
            },
            isDirty: true
        });
    },

    save: async () => {
        const { currentPrediction } = get();
        if (!currentPrediction) return;

        set({ isSaving: true, error: null });
        try {
            await savePrediction(currentPrediction);
            set({ isDirty: false, isSaving: false });
        } catch (e: any) {
            set({ error: e.message, isSaving: false });
        }
    },

    lock: async () => {
        const { currentPrediction, save } = get();
        if (!currentPrediction) return;

        // Optimistic update
        set({
            currentPrediction: { ...currentPrediction, isLocked: true, lockedAt: Date.now() },
            isDirty: true // Mark dirty to trigger save
        });

        await save();
    },

    reset: () => {
        set({ currentPrediction: null, isDirty: false, error: null });
    }
}));
