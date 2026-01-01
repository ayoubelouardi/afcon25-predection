"use client";

import { useState } from "react";
import { Match, MatchPrediction } from "@/types";
import { useEditorStore } from "@/store/useEditorStore";

interface EditorModalProps {
    match: Match;
    prediction?: MatchPrediction;
    onClose: () => void;
}

import Toast from "@/components/ui/Toast";

// Update the component signature to include Toast state
export default function EditorModal({ match, prediction, onClose }: EditorModalProps) {
    const { updateMatch, save } = useEditorStore();
    const [homeScore, setHomeScore] = useState<number | ''>(prediction?.homeScore ?? '');
    const [awayScore, setAwayScore] = useState<number | ''>(prediction?.awayScore ?? '');
    const [penaltyWinner, setPenaltyWinner] = useState<'HOME' | 'AWAY' | undefined>(prediction?.penaltyWinner);
    const [toastMessage, setToastMessage] = useState<{ msg: string, type: 'error' | 'success' } | null>(null);

    const isDraw = homeScore !== '' && awayScore !== '' && homeScore === awayScore;

    const handleSave = async () => {
        // ... (validation logic same as before)
        const finalHome = homeScore === '' ? 0 : homeScore;
        const finalAway = awayScore === '' ? 0 : awayScore;
        const isFinalDraw = finalHome === finalAway;

        if (isFinalDraw && !penaltyWinner) {
            setToastMessage({ msg: "Please select a penalty winner for a draw.", type: 'error' });
            return;
        }

        const predictionData = {
            homeScore: finalHome,
            awayScore: finalAway,
            penaltyWinner: isFinalDraw ? penaltyWinner : undefined
        };

        updateMatch(match.id, predictionData);

        try {
            await save();
            onClose(); // Only close on success
        } catch (error: any) {
            setToastMessage({ msg: 'Failed to save prediction: ' + error.message, type: 'error' });
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>Match Prediction</h3>
                    <button onClick={onClose} className="close-btn">×</button>
                </div>

                <div className="prediction-layout">
                    {/* Home Team */}
                    <div className="team-col home">
                        <span className="flag-lg">{match.homeTeam?.flag || '🏳️'}</span>
                        <span className="name">{match.homeTeam?.name || 'TBD'}</span>
                        <input
                            type="number"
                            min="0"
                            value={homeScore}
                            onChange={(e) => setHomeScore(e.target.value === '' ? '' : parseInt(e.target.value))}
                            className="score-input"
                            placeholder="-"
                        />
                    </div>

                    {/* VS Separator */}
                    <div className="vs-col">
                        <span className="vs">VS</span>
                    </div>

                    {/* Away Team */}
                    <div className="team-col away">
                        <span className="flag-lg">{match.awayTeam?.flag || '🏳️'}</span>
                        <span className="name">{match.awayTeam?.name || 'TBD'}</span>
                        <input
                            type="number"
                            min="0"
                            value={awayScore}
                            onChange={(e) => setAwayScore(e.target.value === '' ? '' : parseInt(e.target.value))}
                            className="score-input"
                            placeholder="-"
                        />
                    </div>
                </div>

                {/* Penalty Picker: Radio Style */}
                {isDraw && (
                    <div className="penalty-section">
                        <h4>Penalty Shootout Winner</h4>
                        <div className="penalty-options">
                            <label className={`radio-option ${penaltyWinner === 'HOME' ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="penalty"
                                    checked={penaltyWinner === 'HOME'}
                                    onChange={() => setPenaltyWinner('HOME')}
                                />
                                <span className="circle"></span>
                                <span className="label-text">{match.homeTeam?.code || 'Home'}</span>
                            </label>

                            <label className={`radio-option ${penaltyWinner === 'AWAY' ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="penalty"
                                    checked={penaltyWinner === 'AWAY'}
                                    onChange={() => setPenaltyWinner('AWAY')}
                                />
                                <span className="circle"></span>
                                <span className="label-text">{match.awayTeam?.code || 'Away'}</span>
                            </label>
                        </div>
                    </div>
                )}

                <div className="modal-actions">
                    <button className="save-btn btn-primary" onClick={handleSave}>
                        Save Prediction
                    </button>
                </div>

                {toastMessage && (
                    <div style={{ position: 'absolute', bottom: '20px', left: '0', right: '0', display: 'flex', justifyContent: 'center' }}>
                        <div style={{
                            background: toastMessage.type === 'error' ? '#f44336' : '#4caf50',
                            color: 'white',
                            padding: '8px 16px',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
                            fontSize: '0.9rem'
                        }}>
                            {toastMessage.msg}
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.8);
            backdrop-filter: blur(8px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
        }

        .modal-content {
            background: #1a1a1a;
            border: 1px solid var(--border-color);
            padding: 24px;
            border-radius: 20px;
            width: 100%;
            max-width: 400px;
            display: flex;
            flex-direction: column;
            gap: 24px;
            animation: slideUp 0.3s ease-out;
            color: white;
        }

        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-header h3 {
            margin: 0;
            font-size: 1.25rem;
        }

        .close-btn {
            font-size: 2rem;
            line-height: 0.5;
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 4px;
        }

        .prediction-layout {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            background: rgba(255,255,255,0.05); /* Slight contrast */
            padding: 20px;
            border-radius: 16px;
        }

        .team-col {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
            flex: 1;
            width: 0; 
        }

        .vs-col {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
            padding-top: 15px; 
            width: 40px;
        }

        .flag-lg { font-size: 2.5rem; }
        .name { 
            font-weight: 700; 
            font-size: 0.95rem; 
            text-align: center; 
            min-height: 2.4em; 
            display: flex;
            align-items: center;
            line-height: 1.2;
        }
        .vs { font-weight: 900; color: rgba(255,255,255,0.3); font-size: 10px; letter-spacing: 2px; }

        .score-input {
            width: 70px;
            height: 70px;
            text-align: center;
            font-size: 2rem;
            font-weight: 800;
            border-radius: 16px;
            border: 2px solid rgba(255,255,255,0.1);
            background: rgba(0,0,0,0.3);
            color: white; /* Fix: Input text is white */
            transition: all 0.2s;
        }

        .score-input:focus {
            outline: none;
            border-color: var(--primary);
            background: black;
            box-shadow: 0 0 0 4px rgba(var(--primary-rgb), 0.2);
        }

        .score-input::placeholder {
            color: rgba(255,255,255,0.2);
        }

        /* Remove spinner */
        .score-input::-webkit-outer-spin-button,
        .score-input::-webkit-inner-spin-button {
            -webkit-appearance: none;
            margin: 0;
        }

        .penalty-section {
            background: rgba(var(--primary-rgb), 0.1);
            padding: 16px;
            border-radius: 12px;
            text-align: center;
            border: 1px solid rgba(var(--primary-rgb), 0.3);
            animation: fadeIn 0.3s;
        }
        
        .penalty-section h4 {
            margin: 0 0 12px 0;
            font-size: 0.9rem;
            opacity: 0.8;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .penalty-options {
            display: flex;
            gap: 24px;
            justify-content: center;
        }

        .radio-option {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            padding: 8px 16px;
            border-radius: 20px;
            transition: background 0.2s;
        }
        
        .radio-option:hover {
            background: rgba(255,255,255,0.05);
        }

        .radio-option input {
            display: none;
        }

        .circle {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            border: 2px solid rgba(255,255,255,0.4);
            position: relative;
            transition: all 0.2s;
        }

        .radio-option.selected .circle {
            border-color: var(--primary);
            box-shadow: 0 0 0 4px rgba(var(--primary-rgb), 0.2);
        }

        .radio-option.selected .circle::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 10px;
            height: 10px;
            background: var(--primary);
            border-radius: 50%;
        }
        
        .label-text {
            font-weight: 700;
        }

        .btn-primary {
            background: var(--primary);
            color: black;
            padding: 16px;
            border-radius: 16px;
            font-weight: 800;
            font-size: 1rem;
            width: 100%;
            border: none;
            cursor: pointer;
            transition: transform 0.1s;
        }
        
        .btn-primary:active {
            transform: scale(0.98);
        }

        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
      `}</style>
        </div >
    );
}
