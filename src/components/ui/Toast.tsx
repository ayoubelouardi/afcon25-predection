"use client";

import { useEffect } from "react";

interface ToastProps {
    message: string;
    type?: 'info' | 'warning' | 'error' | 'success';
    onClose: () => void;
    duration?: number;
}

export default function Toast({ message, type = 'info', onClose, duration = 3000 }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [onClose, duration]);

    const getIcon = () => {
        switch (type) {
            case 'warning': return '⚠️';
            case 'error': return '❌';
            case 'success': return '✅';
            default: return 'ℹ️';
        }
    };

    return (
        <div className={`toast toast-${type}`} onClick={onClose}>
            <span className="toast-icon">{getIcon()}</span>
            <span className="toast-message">{message}</span>
            <button className="toast-close" onClick={onClose}>×</button>

            <style jsx>{`
                .toast {
                    position: fixed;
                    top: 80px;
                    right: 20px;
                    background: white;
                    border-radius: 12px;
                    padding: 16px 20px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    z-index: 10000;
                    animation: slideIn 0.3s ease-out;
                    max-width: 400px;
                    border-left: 4px solid var(--primary);
                }

                .toast-warning {
                    border-left-color: #ff9800;
                }

                .toast-error {
                    border-left-color: #f44336;
                }

                .toast-success {
                    border-left-color: #4caf50;
                }

                .toast-icon {
                    font-size: 1.5rem;
                }

                .toast-message {
                    flex: 1;
                    font-weight: 500;
                    color: #333;
                }

                .toast-close {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #999;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: background 0.2s;
                }

                .toast-close:hover {
                    background: rgba(0,0,0,0.05);
                }

                @keyframes slideIn {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `}</style>
        </div>
    );
}
