"use client";

import { useEffect } from "react";
import { useUserStore } from "@/store/useUserStore";
import { useEditorStore } from "@/store/useEditorStore";
import Bracket from "@/components/bracket/Bracket";
import DashboardToolbar from "@/components/dashboard/DashboardToolbar";
import { Prediction } from "@/types";

export default function Dashboard() {
    const { user } = useUserStore();
    const { currentPrediction, init } = useEditorStore();

    useEffect(() => {
        if (user && !currentPrediction) {
            const newPred: Prediction = {
                id: crypto.randomUUID(),
                userId: user.username,
                name: `${user.username}'s Bracket`,
                matches: {},
                isLocked: false,
                createdAt: Date.now()
            };
            init(newPred);
        }
    }, [user, currentPrediction, init]);

    return (
        <div style={{ padding: '20px 0' }}>
            <h1>{user?.username ? `${user.username}'s Bracket` : 'Dashboard'}</h1>

            <DashboardToolbar />

            {/* Scroll container for mobile if needed, though component handles it */}
            <Bracket />
        </div>
    );
}
