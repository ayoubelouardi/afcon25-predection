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
        console.log('🟢 Store: init() called with prediction', prediction);
        set({ currentPrediction: prediction, isDirty: false, error: null });
        console.log('✅ Store: init() completed, currentPrediction set');
    },

    updateMatch: (matchId: string, data: MatchPrediction) => {
        console.log('🟢 Store: updateMatch called', { matchId, data });
        const { currentPrediction } = get();
        if (!currentPrediction) {
            console.error('❌ Store: No currentPrediction found!');
            return;
        }

        if (currentPrediction.isLocked) {
            console.warn('⚠️ Store: Prediction is locked, cannot update');
            return;
        }

        const updatedMatches = {
            ...currentPrediction.matches,
            [matchId]: data,
        };

        console.log('🟢 Store: Updated matches', updatedMatches);

        set({
            currentPrediction: {
                ...currentPrediction,
                matches: updatedMatches,
            },
            isDirty: true
        });

        console.log('✅ Store: updateMatch completed, isDirty=true');
    },

    save: async () => {
        console.log('🟢 Store: save() called');
        const { currentPrediction } = get();
        if (!currentPrediction) {
            console.error('❌ Store: No currentPrediction to save!');
            return;
        }

        console.log('🟢 Store: Saving prediction to IndexedDB', currentPrediction);
        set({ isSaving: true, error: null });
        try {
            await savePrediction(currentPrediction);
            console.log('✅ Store: Save to IndexedDB successful');
            set({ isDirty: false, isSaving: false });
        } catch (e: any) {
            console.error('❌ Store: Save to IndexedDB failed', e);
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
