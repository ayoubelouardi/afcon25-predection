"use client";

import { useUserStore } from "@/store/useUserStore";
import Bracket from "@/components/bracket/Bracket";

export default function Dashboard() {
    const { user } = useUserStore();

    return (
        <div style={{ padding: '20px 0' }}>
            <h1>{user?.username ? `${user.username}'s Bracket` : 'Dashboard'}</h1>
            <p style={{ marginBottom: 20 }}>Tap matches to predict (Task 09)</p>

            {/* Scroll container for mobile if needed, though component handles it */}
            <Bracket />
        </div>
    );
}
