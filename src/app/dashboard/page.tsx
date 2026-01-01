"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { useEditorStore } from "@/store/useEditorStore";
import Bracket from "@/components/bracket/Bracket";
import DashboardToolbar from "@/components/dashboard/DashboardToolbar";
import { Prediction } from "@/types";

export default function Dashboard() {
    const router = useRouter();
    const { user } = useUserStore();
    const { currentPrediction, init } = useEditorStore();

    // Redirect to home if no user
    useEffect(() => {
        if (!user) {
            console.log('⚠️ Dashboard: No user, redirecting to home');
            router.push('/');
        }
    }, [user, router]);

    useEffect(() => {
        console.log('🔷 Dashboard: useEffect triggered', {
            user,
            currentPrediction,
            hasUser: !!user,
            hasPrediction: !!currentPrediction
        });

        if (!user) {
            console.log('⚠️ Dashboard: No user found, skipping init');
            return;
        }

        if (currentPrediction) {
            console.log('⚠️ Dashboard: currentPrediction already exists, skipping init', currentPrediction);
            return;
        }

        console.log('✅ Dashboard: Conditions met, creating new prediction');
        const newPred: Prediction = {
            id: crypto.randomUUID(),
            userId: user.username,
            name: `${user.username}'s Bracket`,
            matches: {},
            isLocked: false,
            createdAt: Date.now()
        };
        console.log('🔷 Dashboard: Initializing new prediction', newPred);
        init(newPred);
    }, [user, currentPrediction]); // FIXED: Removed 'init' from dependencies

    // Don't render if no user
    if (!user) {
        return null;
    }

    return (
        <div style={{ padding: '20px 0' }}>
            <h1>{user?.username ? `${user.username}'s Bracket` : 'Dashboard'}</h1>

            <DashboardToolbar />

            {/* Scroll container for mobile if needed, though component handles it */}
            <Bracket />
        </div>
    );
}
