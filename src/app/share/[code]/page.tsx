"use client";

import { useEffect, useState, use } from "react";
import { decodePrediction } from "@/utils/sharing";
import { Prediction } from "@/types";
import Bracket from "@/components/bracket/Bracket";
import { useEditorStore } from "@/store/useEditorStore";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SharedPrediction({ params }: { params: Promise<{ code: string }> }) {
    const router = useRouter();
    const [prediction, setPrediction] = useState<Prediction | null>(null);
    const [error, setError] = useState<string | null>(null);

    // We need to inject this shared prediction into the store to view it with Bracket component
    // BUT the store is global. We don't want to overwrite the user's local work if they have any.
    // Ideally, Bracket component should accept props instead of reading from store.
    // Refactoring Bracket to accept `prediction` prop would be cleaner, 
    // but for now let's use the store's `init` but mark it as "read only" or just "temporary".
    // Actually, `useEditorStore` has `init`. 
    // PROPER FIX: Refactor Bracket to accept optional prediction, falling back to store.
    // OR: Initialize store with this shared prediction. If user goes back to dashboard, we load their local one (Task 10 will need persistence/loading logic explicitly).
    // For this task, I will Refactor Bracket to accept `prediction` prop.

    const { init } = useEditorStore();
    const [code, setCode] = useState<string>("");

    useEffect(() => {
        params.then(unwrapped => {
            setCode(unwrapped.code);
            const decoded = decodePrediction(unwrapped.code);
            if (decoded) {
                // Fill in missing fields for full Prediction object
                const fullPred: Prediction = {
                    id: 'shared',
                    userId: decoded.userId || 'Unknown',
                    name: decoded.name || 'Shared Bracket',
                    matches: decoded.matches || {},
                    isLocked: true,
                    createdAt: decoded.createdAt || Date.now()
                };
                setPrediction(fullPred);
            } else {
                setError("Invalid or corrupted prediction link.");
            }
        });
    }, [params]);

    if (error) {
        return (
            <div className="center-msg">
                <h1>😕 Defaults</h1>
                <p>{error}</p>
                <Link href="/" className="btn-primary">Go Home</Link>
            </div>
        );
    }

    if (!prediction) {
        return <div className="center-msg">Loading shared prediction...</div>;
    }

    return (
        <div className="shared-view">
            <header className="shared-header">
                <div>
                    <h1>{prediction.name}</h1>
                    <p>Predicted by {prediction.userId}</p>
                </div>
                <Link href="/" className="btn-secondary">Make Your Own</Link>
            </header>

            {/* Pass prediction explicitly to Bracket (requires Bracket refactor) */}
            {/* For now, I'll temporarily inject it into store to reuse Bracket logic if I don't refactor. */}
            {/* But refactoring Bracket is safer. Let's assume I will refactor Bracket next. */}
            <Bracket overridePrediction={prediction} />

            <style jsx>{`
            .center-msg {
                text-align: center;
                padding: 40px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 20px;
            }
            .shared-view {
                padding: 20px 0;
            }
            .shared-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0 16px;
                margin-bottom: 20px;
            }
            .btn-secondary {
                padding: 8px 16px;
                background: white;
                color: var(--primary);
                border: 1px solid var(--primary);
                border-radius: 8px;
                text-decoration: none;
                font-weight: 600;
            }
            .btn-primary {
                padding: 10px 20px;
                background: var(--primary);
                color: white;
                border-radius: 8px;
                text-decoration: none;
            }
        `}</style>
        </div>
    );
}
