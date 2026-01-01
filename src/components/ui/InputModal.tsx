"use client";

import { useState, useEffect } from "react";
import Modal from "./Modal";

interface InputModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (value: string) => void;
    title: string;
    placeholder?: string;
    defaultValue?: string;
    confirmText?: string;
}

export default function InputModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    placeholder = "",
    defaultValue = "",
    confirmText = "Submit"
}: InputModalProps) {
    const [value, setValue] = useState(defaultValue);

    // Reset value when modal opens
    useEffect(() => {
        if (isOpen) {
            setValue(defaultValue);
        }
    }, [isOpen, defaultValue]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!value.trim()) return;
        onConfirm(value);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            <form onSubmit={handleSubmit} className="input-content">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={placeholder}
                    className="modal-input"
                    autoFocus
                />
                <div className="actions">
                    <button type="button" className="btn-secondary" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={!value.trim()}
                    >
                        {confirmText}
                    </button>
                </div>

                <style jsx>{`
                    .input-content {
                        display: flex;
                        flex-direction: column;
                        gap: 24px;
                    }

                    .modal-input {
                        width: 100%;
                        padding: 12px 16px;
                        border-radius: 8px;
                        border: 1px solid var(--border-color);
                        background: rgba(255,255,255,0.05);
                        color: white;
                        font-size: 1rem;
                    }
                    
                    .modal-input:focus {
                        outline: none;
                        border-color: var(--primary);
                        background: black;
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
                    
                    .btn-primary:disabled {
                        opacity: 0.5;
                        cursor: not-allowed;
                    }
                `}</style>
            </form>
        </Modal>
    );
}
