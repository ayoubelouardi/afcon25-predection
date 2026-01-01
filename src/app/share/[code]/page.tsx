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
            <Bracket overridePrediction={prediction} />

            <footer className="shared-footer">
                <p>
                    Disclaimer: This site is not affiliated with CAF or AFCON.
                    Predictions are for entertainment purposes only.
                    <br />
                    Contains placeholder ads.
                </p>
                <div className="ad-box">
                    [Ad Placeholder]
                </div>
            </footer>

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
            .shared-footer {
                margin-top: 40px;
                padding: 20px;
                text-align: center;
                border-top: 1px solid var(--border-color);
                color: var(--text-color);
                opacity: 0.7;
                font-size: 0.8rem;
            }
            .ad-box {
                margin-top: 10px;
                background: rgba(0,0,0,0.05);
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 8px;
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
