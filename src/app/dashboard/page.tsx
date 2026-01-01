"use client";

import { useUserStore } from "@/store/useUserStore";

export default function Dashboard() {
    const { user } = useUserStore();

    return (
        <div style={{ padding: 20 }}>
            <h1>Dashboard</h1>
            <p>Welcome, {user?.username || 'Guest'}!</p>
            <p>⚠️ This is a placeholder. Task 10 will implement the full dashboard.</p>
        </div>
    );
}
