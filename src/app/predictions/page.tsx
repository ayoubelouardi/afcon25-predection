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
                    <span className="create-text">Create New Bracket</span>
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
                                <span className="completion">{completion}</span>
                                <div className="meta">
                                    <span className="matches-label">Matches</span>
                                    <span>•</span>
                                    <span className="date">{new Date(prediction.createdAt).toLocaleDateString()}</span>
                                </div>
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
                    padding: 40px 20px;
                    max-width: 1200px;
                    margin: 0 auto;
                    min-height: 100vh;
                }

                .page-header {
                    margin-bottom: 60px;
                    text-align: center;
                }

                .page-header h1 {
                    font-size: 3rem;
                    font-weight: 800;
                    margin-bottom: 12px;
                    background: linear-gradient(135deg, #fff 0%, #ccc 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .page-header p {
                    color: rgba(255, 255, 255, 0.7);
                    font-size: 1.1rem;
                }

                .predictions-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 30px;
                }

                .prediction-card {
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255, 215, 0, 0.3); /* Golden border with 30% opacity */
                    border-radius: 20px;
                    padding: 30px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-decoration: none;
                    color: inherit;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    min-height: 220px;
                    position: relative;
                    backdrop-filter: blur(10px);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), inset 0 0 10px rgba(255, 215, 0, 0.05);
                }

                .prediction-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.05);
                    border-color: rgba(255, 215, 0, 0.8); /* Brighter gold on hover */
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 215, 0, 0.2);
                }

                .create-card {
                    border: 2px dashed rgba(255, 255, 255, 0.2);
                    background: transparent;
                    align-items: center;
                    justify-content: center;
                    gap: 16px;
                }

                .create-card:hover {
                    border-color: var(--primary);
                    background: rgba(var(--primary-rgb), 0.05);
                }

                .plus-icon {
                    font-size: 2.5rem;
                    color: var(--primary);
                    background: rgba(var(--primary-rgb), 0.1);
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.3s ease;
                }

                .create-card:hover .plus-icon {
                    transform: scale(1.1) rotate(90deg);
                    background: var(--primary);
                    color: black;
                }

                .create-text {
                    font-weight: 600;
                    font-size: 1.1rem;
                }

                .card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 20px;
                }

                .card-header h3 {
                    font-size: 1.4rem;
                    margin: 0;
                    font-weight: 700;
                    line-height: 1.3;
                }

                .lock-icon {
                    font-size: 1.2rem;
                    background: rgba(255, 255, 255, 0.1);
                    padding: 6px;
                    border-radius: 8px;
                }

                .card-body {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .completion {
                    font-size: 2rem;
                    font-weight: 800;
                    color: var(--primary);
                    line-height: 1;
                }

                .meta {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.9rem;
                    color: rgba(255, 255, 255, 0.5);
                }

                .matches-label {
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-size: 0.8rem;
                    font-weight: 600;
                }
            `}</style>
        </div>
    );
}
