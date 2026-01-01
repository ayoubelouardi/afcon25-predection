import { useEditorStore } from "@/store/useEditorStore";
import { encodePrediction } from "@/utils/sharing";
import confetti from "canvas-confetti";
import { useState } from "react";
import ConfirmationModal from "@/components/ui/ConfirmationModal";
import InputModal from "@/components/ui/InputModal";
import Toast from "@/components/ui/Toast";

export default function DashboardToolbar() {
    const { currentPrediction, reset, lock, isSaving } = useEditorStore();
    const [showResetModal, setShowResetModal] = useState(false);
    const [showLockModal, setShowLockModal] = useState(false);
    const [showCopyModal, setShowCopyModal] = useState(false);
    const [copyUrl, setCopyUrl] = useState("");
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    if (!currentPrediction) return null;

    const handleReset = () => {
        reset();
        window.location.reload();
    };

    const handleLock = async () => {
        await lock();
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    };

    const handleShare = () => {
        const code = encodePrediction(currentPrediction);
        const url = `${window.location.origin}/share/${code}`;

        navigator.clipboard.writeText(url).then(() => {
            setToastMessage("Prediction link copied to clipboard! Share it with friends.");
        }).catch(() => {
            setCopyUrl(url);
            setShowCopyModal(true);
        });
    };

    const predictedCount = Object.keys(currentPrediction.matches).length;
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
                        <button onClick={() => setShowResetModal(true)} className="btn-secondary">Reset</button>
                        <button
                            onClick={() => setShowLockModal(true)}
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

            <ConfirmationModal
                isOpen={showResetModal}
                onClose={() => setShowResetModal(false)}
                onConfirm={handleReset}
                title="Clear Prediction"
                message="Are you sure you want to clear your prediction? This cannot be undone."
                confirmText="Reset"
                isDestructive
            />

            <ConfirmationModal
                isOpen={showLockModal}
                onClose={() => setShowLockModal(false)}
                onConfirm={handleLock}
                title="Lock Prediction"
                message="Lock your prediction? You won't be able to edit it afterwards!"
                confirmText="Lock & Submit"
            />

            <InputModal
                isOpen={showCopyModal}
                onClose={() => setShowCopyModal(false)}
                onConfirm={() => { }} // No-op, just viewing
                title="Copy Link"
                defaultValue={copyUrl}
                confirmText="Close"
            />

            {toastMessage && (
                <Toast
                    message={toastMessage}
                    type="success"
                    onClose={() => setToastMessage(null)}
                />
            )}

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
