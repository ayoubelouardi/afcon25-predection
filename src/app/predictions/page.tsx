"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { useEditorStore } from "@/store/useEditorStore";
import Link from "next/link";
import InputModal from "@/components/ui/InputModal";

export default function PredictionsPage() {
    const router = useRouter();
    const { user } = useUserStore();
    const { allPredictions, loadAllPredictions, createNewPrediction } = useEditorStore();

    const [showCreateModal, setShowCreateModal] = useState(false);

    useEffect(() => {
        if (!user) {
            router.push('/');
            return;
        }
        loadAllPredictions(user.username);
    }, [user, loadAllPredictions, router]);

    const handleCreateNew = async (name: string) => {
        if (!user) return;
        try {
            const newPred = await createNewPrediction(user.username, name);
            router.push(`/dashboard?id=${newPred.id}`);
        } catch (error) {
            console.error("Failed to create prediction", error);
        }
    };

    if (!user) {
        return null;
    }

    return (
        <div className="predictions-page">
            <header className="page-header">
                <h1>My Predictions</h1>
                <p>Manage your AFCON 2025 bracket predictions</p>
            </header>

            <div className="predictions-grid">
                {/* Create New Card */}
                <button className="prediction-card create-card" onClick={() => setShowCreateModal(true)}>
                    <div className="plus-icon">+</div>
                    <span>Create New Prediction</span>
                </button>

                {/* Existing Predictions */}
                {allPredictions.map(prediction => {
                    const matchCount = Object.keys(prediction.matches).length;
                    const totalMatches = 16;
                    const completion = `${matchCount}/${totalMatches}`;

                    return (
                        <Link
                            key={prediction.id}
                            href={`/dashboard?id=${prediction.id}`}
                            className="prediction-card"
                        >
                            <div className="card-header">
                                <h3>{prediction.name}</h3>
                                {prediction.isLocked && <span className="lock-icon">🔒</span>}
                            </div>
                            <div className="card-body">
                                <p className="completion">{completion} matches</p>
                                <p className="date">
                                    {new Date(prediction.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>

            <InputModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onConfirm={handleCreateNew}
                title="Create New Prediction"
                placeholder="e.g. Winner Bracket"
                defaultValue={`Bracket ${allPredictions.length + 1}`}
                confirmText="Create"
            />

            <style jsx>{`
                .predictions-page {
                    padding: 20px;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .page-header {
                    margin-bottom: 40px;
                }

                .page-header h1 {
                    font-size: 2rem;
                    margin-bottom: 8px;
                }

                .page-header p {
                    color: var(--text-color);
                    opacity: 0.7;
                }

                .predictions-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 20px;
                }

                .prediction-card {
                    background: var(--card-bg);
                    border: 2px solid var(--border-color);
                    border-radius: 16px;
                    padding: 24px;
                    cursor: pointer;
                    transition: all 0.2s;
                    text-decoration: none;
                    color: inherit;
                    display: block;
                }

                .prediction-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 16px rgba(0,0,0,0.1);
                    border-color: var(--primary);
                }

                .create-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    border-style: dashed;
                    min-height: 200px;
                }

                .plus-icon {
                    font-size: 3rem;
                    color: var(--primary);
                }

                .card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: start;
                    margin-bottom: 16px;
                }

                .card-header h3 {
                    font-size: 1.25rem;
                    margin: 0;
                }

                .lock-icon {
                    font-size: 1.2rem;
                }

                .card-body {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .completion {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--primary);
                }

                .date {
                    font-size: 0.9rem;
                    color: var(--text-color);
                    opacity: 0.6;
                }
            `}</style>
        </div>
    );
}
