"use client";

import Modal from "./Modal";

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    isDestructive?: boolean;
}

export default function ConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    isDestructive = false
}: ConfirmationModalProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            <div className="confirmation-content">
                <p>{message}</p>
                <div className="actions">
                    <button className="btn-secondary" onClick={onClose}>
                        {cancelText}
                    </button>
                    <button
                        className={`btn-primary ${isDestructive ? 'btn-danger' : ''}`}
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                    >
                        {confirmText}
                    </button>
                </div>

                <style jsx>{`
                    .confirmation-content {
                        display: flex;
                        flex-direction: column;
                        gap: 24px;
                    }
                    
                    p {
                        color: var(--text-color);
                        opacity: 0.9;
                        line-height: 1.5;
                        margin: 0;
                    }

                    .actions {
                        display: flex;
                        gap: 12px;
                        justify-content: flex-end;
                    }

                    .btn-secondary {
                        padding: 10px 20px;
                        border-radius: 8px;
                        background: transparent;
                        border: 1px solid var(--border-color);
                        color: white;
                        font-weight: 600;
                        cursor: pointer;
                    }

                    .btn-primary {
                        padding: 10px 20px;
                        border-radius: 8px;
                        background: var(--primary);
                        border: none;
                        color: white;
                        font-weight: 600;
                        cursor: pointer;
                    }

                    .btn-danger {
                        background: #d32f2f;
                    }
                `}</style>
            </div>
        </Modal>
    );
}
