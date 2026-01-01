"use client";

import { useEditorStore } from "@/store/useEditorStore";
import { encodePrediction } from "@/utils/sharing";
import confetti from "canvas-confetti";

export default function DashboardToolbar() {
    const { currentPrediction, reset, lock, isSaving } = useEditorStore();

    if (!currentPrediction) return null;

    const handleReset = () => {
        if (confirm("Are you sure you want to clear your prediction?")) {
            reset(); // This resets store state, but we might want to keep the ID and just clear matches?
            // The store `reset` sets currentPrediction to null.
            // But Dashboard logic will re-init a new one if null.
            // So effectively this clears it. 
            // Ideally we would have a `clearMatches` action, but `reset` works for full restart.
            window.location.reload(); // Simple refresh to trigger re-init logic in Dashboard
        }
    };

    const handleLock = async () => {
        if (confirm("Lock your prediction? You won't be able to edit it afterwards!")) {
            await lock();
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    };


    const handleShare = () => {
        const code = encodePrediction(currentPrediction);
        const url = `${window.location.origin}/share/${code}`;

        navigator.clipboard.writeText(url).then(() => {
            alert("Prediction link copied to clipboard! Share it with friends.");
        }).catch(() => {
            prompt("Copy this link:", url);
        });
    };

    const predictedCount = Object.keys(currentPrediction.matches).length;
    // Total slots to predict: 16 (R16) + 8 (QF) + 4 (SF) + 2 (Final/3rd) = 30?
    // Wait, user predicts scores for matches.
    // There are 8 R16, 4 QF, 2 SF, 1 Final, 1 3rd = 16 matches total.
    const totalMatches = 16;
    const progress = Math.round((predictedCount / totalMatches) * 100);

    return (
        <div className="toolbar glass">
            <div className="status">
                <span className="badge">{currentPrediction.isLocked ? "🔒 LOCKED" : "✏️ DRAFT"}</span>
                <span className="progress-text">{predictedCount}/{totalMatches} Matches</span>
            </div>

            <div className="progress-bar">
                <div className="fill" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="actions">
                {!currentPrediction.isLocked && (
                    <>
                        <button onClick={handleReset} className="btn-secondary">Reset</button>
                        <button
                            onClick={handleLock}
                            className="btn-primary"
                            disabled={predictedCount < totalMatches || isSaving}
                        >
                            {isSaving ? "Locking..." : "Lock & Submit"}
                        </button>
                    </>
                )}
                {currentPrediction.isLocked && (
                    <button onClick={handleShare} className="btn-primary">Share Prediction</button>
                )}
            </div>

            <style jsx>{`
        .toolbar {
            margin-bottom: var(--space-lg);
            padding: 16px;
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .status {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.9rem;
            font-weight: 600;
        }

        .badge {
            background: rgba(0,0,0,0.1);
            padding: 4px 8px;
            border-radius: 4px;
        }

        .progress-bar {
            height: 8px;
            background: rgba(0,0,0,0.1);
            border-radius: 4px;
            overflow: hidden;
        }

        .fill {
            height: 100%;
            background: var(--primary);
            transition: width 0.3s ease;
        }

        .actions {
            display: flex;
            gap: 12px;
            justify-content: flex-end;
        }

        .btn-secondary {
            padding: 8px 16px;
            border-radius: 8px;
            font-weight: 600;
            background: transparent;
            border: 1px solid var(--border-color);
        }

        .btn-primary {
            padding: 8px 16px;
            border-radius: 8px;
            font-weight: 600;
            background: var(--primary);
            color: white;
            border: none;
        }
        
        .btn-primary:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
      `}</style>
        </div>
    );
}
