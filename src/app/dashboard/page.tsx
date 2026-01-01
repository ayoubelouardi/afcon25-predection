"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { useEditorStore } from "@/store/useEditorStore";
import Bracket from "@/components/bracket/Bracket";
import DashboardToolbar from "@/components/dashboard/DashboardToolbar";

function DashboardContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const predictionId = searchParams.get('id');

    const { user } = useUserStore();
    const { currentPrediction, allPredictions, loadAllPredictions, selectPrediction } = useEditorStore();

    // Redirect to home if no user
    useEffect(() => {
        if (!user) {
            console.log('⚠️ Dashboard: No user, redirecting to home');
            router.push('/');
        }
    }, [user, router]);

    // Load all predictions and select the one from URL
    useEffect(() => {
        if (!user) return;

        const loadAndSelect = async () => {
            // Load all predictions if not loaded
            if (allPredictions.length === 0) {
                await loadAllPredictions(user.username);
            }

            // If no prediction ID in URL, redirect to predictions page
            if (!predictionId) {
                console.log('⚠️ Dashboard: No prediction ID, redirecting to predictions');
                router.push('/predictions');
                return;
            }

            // Select the prediction from URL
            if (currentPrediction?.id !== predictionId) {
                selectPrediction(predictionId);
            }
        };

        loadAndSelect();
    }, [user, predictionId, allPredictions.length, currentPrediction?.id, loadAllPredictions, selectPrediction, router]);

    // Don't render dashboard if no user or no prediction
    if (!user || !currentPrediction) {
        return null;
    }

    return (
        <div style={{ padding: '20px 0' }}>
            <div className="breadcrumb">
                <a href="/predictions">← Back to Predictions</a>
            </div>

            <h1>{currentPrediction.name}</h1>

            <DashboardToolbar />

            <Bracket />

            <style jsx>{`
                .breadcrumb {
                    margin-bottom: 16px;
                }
                .breadcrumb a {
                    color: var(--primary);
                    text-decoration: none;
                    font-weight: 600;
                }
                .breadcrumb a:hover {
                    text-decoration: underline;
                }
            `}</style>
        </div>
    );
}

export default function Dashboard() {
    return (
        <Suspense fallback={
            <div style={{ padding: '40px', textAlign: 'center' }}>
                Loading dashboard...
            </div>
        }>
            <DashboardContent />
        </Suspense>
    );
}
