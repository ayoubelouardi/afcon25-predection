import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { User, Prediction } from '@/types';

interface AfconDB extends DBSchema {
    users: {
        key: string;
        value: User;
    };
    predictions: {
        key: string;
        value: Prediction;
        indexes: { 'by-user': string };
    };
}

const DB_NAME = 'afcon-2025-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<AfconDB>>;

export const getDB = () => {
    if (!dbPromise) {
        dbPromise = openDB<AfconDB>(DB_NAME, DB_VERSION, {
            upgrade(db) {
                // Users store (key is technically usually 'me' since it's local only, but allows flexibility)
                if (!db.objectStoreNames.contains('users')) {
                    db.createObjectStore('users', { keyPath: 'username' });
                }
                // Predictions store
                if (!db.objectStoreNames.contains('predictions')) {
                    const predictionStore = db.createObjectStore('predictions', {
                        keyPath: 'id',
                    });
                    predictionStore.createIndex('by-user', 'userId');
                }
            },
        });
    }
    return dbPromise;
};

// --- User Repo ---

export const saveUser = async (user: User): Promise<string> => {
    const db = await getDB();
    await db.put('users', user);
    return user.username;
};

export const getUser = async (username: string): Promise<User | undefined> => {
    const db = await getDB();
    return db.get('users', username);
};

// Helper for the single-user local constraint
// We assume only one user normally, but key by username just in case.
// Spec says: "User exists per browser only", "Username editable".
// A singleton approach might be: always save to key 'current_user'.
// But `User { username }` suggests username is identity.
// Let's persist using a fixed key for the "session" user if needed, but for now strict KV.

export const getAllUsers = async (): Promise<User[]> => {
    const db = await getDB();
    return db.getAll('users');
}


// --- Prediction Repo ---

export const savePrediction = async (prediction: Prediction): Promise<string> => {
    const db = await getDB();
    await db.put('predictions', prediction);
    return prediction.id;
};

export const getPrediction = async (id: string): Promise<Prediction | undefined> => {
    const db = await getDB();
    return db.get('predictions', id);
};

export const getUserPredictions = async (userId: string): Promise<Prediction[]> => {
    const db = await getDB();
    return db.getAllFromIndex('predictions', 'by-user', userId);
};

export const deletePrediction = async (id: string): Promise<void> => {
    const db = await getDB();
    await db.delete('predictions', id);
};
