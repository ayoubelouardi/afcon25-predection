import { create } from 'zustand';
import { Prediction, MatchPrediction } from '@/types';
import { savePrediction as savePredictionToDB, getUserPredictions, deletePrediction as deletePredictionFromDB } from '@/lib/db';

interface EditorState {
    currentPrediction: Prediction | null;
    allPredictions: Prediction[];
    isDirty: boolean;
    isSaving: boolean;
    error: string | null;

    init: (prediction: Prediction) => void;
    loadAllPredictions: (userId: string) => Promise<void>;
    selectPrediction: (id: string) => void;
    createNewPrediction: (userId: string, name: string) => Promise<Prediction>;
    deletePrediction: (id: string) => Promise<void>;
    renamePrediction: (id: string, name: string) => Promise<void>;
    updateMatch: (matchId: string, data: MatchPrediction) => void;
    save: () => Promise<void>;
    lock: () => Promise<void>;
    reset: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
    currentPrediction: null,
    allPredictions: [],
    isDirty: false,
    isSaving: false,
    error: null,

    init: (prediction: Prediction) => {
        console.log('🟢 Store: init() called with prediction', prediction);
        set({ currentPrediction: prediction, isDirty: false, error: null });
        console.log('✅ Store: init() completed, currentPrediction set');
    },

    loadAllPredictions: async (userId: string) => {
        console.log('🟢 Store: loadAllPredictions() called for user', userId);
        try {
            const predictions = await getUserPredictions(userId);
            console.log('✅ Store: Loaded predictions', predictions.length);
            set({ allPredictions: predictions });
        } catch (e: any) {
            console.error('❌ Store: Failed to load predictions', e);
            set({ error: e.message });
        }
    },

    selectPrediction: (id: string) => {
        console.log('🟢 Store: selectPrediction() called', id);
        const { allPredictions } = get();
        const prediction = allPredictions.find(p => p.id === id);
        if (prediction) {
            set({ currentPrediction: prediction, isDirty: false });
            console.log('✅ Store: Prediction selected');
        } else {
            console.error('❌ Store: Prediction not found', id);
        }
    },

    createNewPrediction: async (userId: string, name: string) => {
        console.log('🟢 Store: createNewPrediction() called', { userId, name });
        const newPrediction: Prediction = {
            id: crypto.randomUUID(),
            userId,
            name,
            matches: {},
            isLocked: false,
            createdAt: Date.now()
        };

        try {
            await savePredictionToDB(newPrediction);
            const { allPredictions } = get();
            set({
                allPredictions: [...allPredictions, newPrediction],
                currentPrediction: newPrediction
            });
            console.log('✅ Store: New prediction created');
            return newPrediction;
        } catch (e: any) {
            console.error('❌ Store: Failed to create prediction', e);
            set({ error: e.message });
            throw e;
        }
    },

    deletePrediction: async (id: string) => {
        console.log('🟢 Store: deletePrediction() called', id);
        try {
            await deletePredictionFromDB(id);
            const { allPredictions, currentPrediction } = get();
            const updated = allPredictions.filter(p => p.id !== id);
            set({
                allPredictions: updated,
                currentPrediction: currentPrediction?.id === id ? null : currentPrediction
            });
            console.log('✅ Store: Prediction deleted');
        } catch (e: any) {
            console.error('❌ Store: Failed to delete prediction', e);
            set({ error: e.message });
        }
    },

    renamePrediction: async (id: string, name: string) => {
        console.log('🟢 Store: renamePrediction() called', { id, name });
        const { allPredictions, currentPrediction } = get();
        const prediction = allPredictions.find(p => p.id === id);

        if (!prediction) {
            console.error('❌ Store: Prediction not found');
            return;
        }

        const updated = { ...prediction, name };

        try {
            await savePredictionToDB(updated);
            set({
                allPredictions: allPredictions.map(p => p.id === id ? updated : p),
                currentPrediction: currentPrediction?.id === id ? updated : currentPrediction
            });
            console.log('✅ Store: Prediction renamed');
        } catch (e: any) {
            console.error('❌ Store: Failed to rename prediction', e);
            set({ error: e.message });
        }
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
        const { currentPrediction, allPredictions } = get();
        if (!currentPrediction) {
            console.error('❌ Store: No currentPrediction to save!');
            return;
        }

        console.log('🟢 Store: Saving prediction to IndexedDB', currentPrediction);
        set({ isSaving: true, error: null });
        try {
            await savePredictionToDB(currentPrediction);
            // Update in allPredictions array
            const updated = allPredictions.map(p =>
                p.id === currentPrediction.id ? currentPrediction : p
            );
            console.log('✅ Store: Save to IndexedDB successful');
            set({ isDirty: false, isSaving: false, allPredictions: updated });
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
