"use client";

import { useState, useEffect } from "react";
import { Match, MatchPrediction } from "@/types";
import { useEditorStore } from "@/store/useEditorStore";

interface EditorModalProps {
    match: Match;
    prediction?: MatchPrediction;
    onClose: () => void;
}

export default function EditorModal({ match, prediction, onClose }: EditorModalProps) {
    const { updateMatch } = useEditorStore();
    const [homeScore, setHomeScore] = useState(prediction?.homeScore ?? 0);
    const [awayScore, setAwayScore] = useState(prediction?.awayScore ?? 0);
    const [penaltyWinner, setPenaltyWinner] = useState<'HOME' | 'AWAY' | undefined>(prediction?.penaltyWinner);

    const isDraw = homeScore === awayScore;
    const areScoresEqualAndValid = homeScore !== undefined && awayScore !== undefined && homeScore === awayScore;
    const homeTeam = match.homeTeam;
    const awayTeam = match.awayTeam;

    const handleSave = () => {
        // Validation: If draw, must have penalty winner
        if (isDraw && !penaltyWinner) {
            alert("Please select a penalty winner for a draw.");
            return;
        }

        updateMatch(match.id, {
            homeScore,
            awayScore,
            penaltyWinner: isDraw ? penaltyWinner : undefined
        });

        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>Match Prediction</h3>
                    <button onClick={onClose} className="close-btn">×</button>
                </div>

                <div className="matchup">
                    <div className="team">
                        <span className="flag-lg">{match.homeTeam?.flag || '🏳️'}</span>
                        <span className="name">{match.homeTeam?.name || 'TBD'}</span>
                    </div>
                    <span className="vs">VS</span>
                    <div className="team">
                        <span className="flag-lg">{match.awayTeam?.flag || '🏳️'}</span>
                        <span className="name">{match.awayTeam?.name || 'TBD'}</span>
                    </div>
                </div>

                <div className="scores-input">
                    <div className="team-input">
                        <span>{match.homeTeam?.flag} {match.homeTeam?.code}</span>
                        <input
                            type="number"
                            min="0"
                            value={homeScore}
                            onChange={(e) => setHomeScore(parseInt(e.target.value) || 0)}
                        />
                    </div>
                    <span className="vs">VS</span>
                    <div className="team-input">
                        <input
                            type="number"
                            min="0"
                            value={awayScore}
                            onChange={(e) => setAwayScore(parseInt(e.target.value) || 0)}
                        />
                        <span>{match.awayTeam?.flag} {match.awayTeam?.code}</span>
                    </div>
                </div>

                {/* Only show penalty picker if scores are equal and not empty */}
                {areScoresEqualAndValid && (
                    <div className="penalty-section">
                        <h3>Penalty Shootout Winner</h3>
                        <div className="penalty-options">
                            <button
                                className={`p-btn ${penaltyWinner === 'HOME' ? 'selected' : ''}`}
                                onClick={() => setPenaltyWinner('HOME')}
                            >
                                {match.homeTeam?.name} Wins
                            </button>
                            <button
                                className={`p-btn ${penaltyWinner === 'AWAY' ? 'selected' : ''}`}
                                onClick={() => setPenaltyWinner('AWAY')}
                            >
                                {match.awayTeam?.name} Wins
                            </button>
                        </div>
                    </div>
                )}

                <div className="modal-actions">
                    <button className="save-btn btn-primary" onClick={handleSave}>
                        Save Prediction
                    </button>
                </div>

            </div>

            <style jsx>{`
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.6);
            backdrop-filter: blur(4px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
        }

        .modal-content {
            background: var(--card-bg);
            padding: 24px;
            border-radius: 16px;
            width: 100%;
            max-width: 400px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            animation: slideUp 0.3s ease-out;
        }

        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .close-btn {
            font-size: 1.5rem;
            line-height: 1;
        }

        .matchup {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(0,0,0,0.03);
            padding: 16px;
            border-radius: 12px;
        }

        .team {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            flex: 1;
        }

        .flag-lg { font-size: 2rem; }
        .name { font-weight: 600; font-size: 0.9rem; text-align: center; }
        .vs { font-weight: 800; color: var(--text-color); opacity: 0.5; }

        .score-inputs {
            display: flex;
            justify-content: center;
            gap: 40px;
        }

        .input-col {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }

        .score-input {
            width: 60px;
            height: 60px;
            text-align: center;
            font-size: 1.5rem;
            font-weight: 700;
            border-radius: 8px;
            border: 2px solid var(--border-color);
            background: var(--bg-color);
        }

        .score-input:focus {
            outline: none;
            border-color: var(--primary);
        }

        .penalty-section {
            background: rgba(255, 165, 0, 0.1);
            padding: 12px;
            border-radius: 8px;
            text-align: center;
            border: 1px dashed orange;
        }

        .penalty-toggles {
            display: flex;
            gap: 12px;
            justify-content: center;
            margin-top: 8px;
        }

        .penalty-btn {
            padding: 8px 16px;
            border: 1px solid var(--border-color);
            border-radius: 20px;
            background: var(--bg-color);
            font-weight: 600;
            transition: all 0.2s;
        }

        .penalty-btn.selected {
            background: var(--primary);
            color: white;
            border-color: var(--primary);
        }

        .btn-primary {
            background: var(--primary);
            color: white;
            padding: 14px;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            margin-top: 10px;
        }

        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
        </div >
    );
}
