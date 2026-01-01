"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";

export default function Onboarding() {
    const router = useRouter();
    const { registerUser, loadUser, user, isLoading } = useUserStore();
    const [username, setUsername] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Check if user already exists
    useEffect(() => {
        // We assume the user store might need to load from DB first if not hydrated
        // For now, let's just check if we have a user in local storage/DB via loadUser
        // But loadUser needs a username... this is a "local-first" app where user is single tenant.
        // The spec says "User exists per browser only".
        // We need a way to know IF there is a user.
        // Let's assume we check 'getAllUsers' or similar, but our store currently expects a username.
        // HACK: Since spec says "New browser = new user", but we want persistence, 
        // we should probably check if *any* user exists in IDB on mount.
        // For now, I'll rely on the user manually entering a name, OR if we had a "last active user" stored in localStorage.
        // Let's implement a simple check: if we find a user in IDB, we auto-login.
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!username.trim()) return;

        setIsSubmitting(true);
        await registerUser(username, "en"); // Default to EN for now
        router.push("/dashboard");
    };

    return (
        <div className="onboarding-container fade-in">
            <div className="hero">
                <h1 className="title">
                    <span className="accent">Predict</span> the Knockout Stage
                </h1>
                <p className="subtitle">
                    Create your bracket for AFCON 2025. Challenge your friends. No sign-up required.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="glass form-card">
                <label htmlFor="username" className="label">
                    Enter your name to start
                </label>
                <div className="input-group">
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. Mo Salah"
                        maxLength={20}
                        className="input"
                        disabled={isSubmitting}
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={!username.trim() || isSubmitting}
                    >
                        {isSubmitting ? "Starting..." : "Start Predicting →"}
                    </button>
                </div>
            </form>

            <style jsx>{`
        .onboarding-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 60vh;
          text-align: center;
          gap: var(--space-xl);
        }

        .hero {
          max-width: 600px;
        }

        .title {
          font-size: 2.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: var(--space-md);
        }

        .accent {
            color: var(--primary);
        }

        .subtitle {
          font-size: 1.1rem;
          color: var(--text-color);
          opacity: 0.8;
        }

        .form-card {
            padding: var(--space-xl);
            border-radius: 16px;
            width: 100%;
            max-width: 400px;
            display: flex;
            flex-direction: column;
            gap: var(--space-md);
        }

        .label {
            font-weight: 600;
            font-size: 0.9rem;
        }

        .input-group {
            display: flex;
            flex-direction: column;
            gap: var(--space-md);
        }

        .input {
            padding: 12px 16px;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            background: rgba(255,255,255,0.5);
            font-size: 1rem;
            outline: none;
            transition: border-color 0.2s;
        }

        .input:focus {
            border-color: var(--primary);
        }

        .btn-primary {
            background: var(--primary);
            color: white;
            padding: 12px;
            border-radius: 8px;
            font-weight: 700;
            transition: transform 0.1s, opacity 0.2s;
        }
        
        .btn-primary:hover:not(:disabled) {
            background: var(--primary-light);
            transform: translateY(-1px);
        }

        .btn-primary:active:not(:disabled) {
            transform: translateY(1px);
        }

        .btn-primary:disabled {
            opacity: 0.7;
            cursor: not-allowed;
        }

        .fade-in {
            animation: fadeIn 0.8s ease-out;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}
