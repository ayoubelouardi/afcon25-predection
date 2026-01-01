"use client";

import { useState } from "react";
import { useEditorStore } from "@/store/useEditorStore";
import { INITIAL_MATCHES } from "@/data/matches";
import { getNextRoundMatches } from "@/utils/bracket";
import { Match, Prediction } from "@/types";
import MatchNode from "./MatchNode";
import EditorModal from "@/components/editor/EditorModal";
import Toast from "@/components/ui/Toast";

interface BracketProps {
    overridePrediction?: Prediction | null;
}

export default function Bracket({ overridePrediction }: BracketProps) {
    const { currentPrediction: storePrediction } = useEditorStore();

    // logic: if override is provided, use it. Else use store.
    const activePrediction = overridePrediction !== undefined ? overridePrediction : storePrediction;

    const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    // Combine initial matches + prediction logic
    const matches = activePrediction
        ? getNextRoundMatches(activePrediction.matches)
        : INITIAL_MATCHES;

    const handleMatchClick = (matchId: string) => {
        // If viewing a shared prediction (override), it's read-only.
        if (overridePrediction) return;

        const match = matches.find(m => m.id === matchId);
        if (!match) return;

        // Disable editing if teams are not yet decided (TBD)
        const isHomeTBD = !match.homeTeam || match.homeTeam.code === 'TBD';
        const isAwayTBD = !match.awayTeam || match.awayTeam.code === 'TBD';

        if (isHomeTBD || isAwayTBD) {
            setToastMessage("Waiting for teams to be determined before predicting!");
            return;
        }

        if (activePrediction?.isLocked) {
            setToastMessage("Prediction is locked!");
            return;
        }

        setSelectedMatch(match);
    };

    const r16 = matches.filter(m => m.round === 'R16');
    const qf = matches.filter(m => m.round === 'QF');
    const sf = matches.filter(m => m.round === 'SF');
    const thirdPlace = matches.filter(m => m.round === '3RD');
    const final = matches.filter(m => m.round === 'FINAL');

    return (
        <div className="bracket-container">
            {/* Round of 16 Column */}
            <div className="round-column r16">
                <h3 className="round-title">Round of 16</h3>
                <div className="matches-stack">
                    {r16.map(m => (
                        <MatchNode
                            key={m.id}
                            match={m}
                            prediction={activePrediction?.matches[m.id]}
                            onClick={handleMatchClick}
                        />
                    ))}
                </div>
            </div>

            {/* Quarter Finals Column */}
            <div className="round-column qf">
                <h3 className="round-title">Quarter Finals</h3>
                <div className="matches-stack" style={{ justifyContent: 'space-around' }}>
                    {qf.map(m => (
                        <MatchNode
                            key={m.id}
                            match={m}
                            prediction={activePrediction?.matches[m.id]}
                            onClick={handleMatchClick}
                        />
                    ))}
                </div>
            </div>

            {/* Semi Finals Column */}
            <div className="round-column sf">
                <h3 className="round-title">Semi Finals</h3>
                <div className="matches-stack" style={{ justifyContent: 'space-around' }}>
                    {sf.map(m => (
                        <MatchNode
                            key={m.id}
                            match={m}
                            prediction={activePrediction?.matches[m.id]}
                            onClick={handleMatchClick}
                        />
                    ))}
                </div>
            </div>

            {/* Third Place Column */}
            <div className="round-column third-place">
                <h3 className="round-title">3rd Place</h3>
                <div className="matches-stack" style={{ justifyContent: 'center' }}>
                    {thirdPlace.map(m => (
                        <MatchNode
                            key={m.id}
                            match={m}
                            prediction={activePrediction?.matches[m.id]}
                            onClick={handleMatchClick}
                        />
                    ))}
                </div>
            </div>

            {/* Final Column */}
            <div className="round-column final">
                <h3 className="round-title">Final</h3>
                <div className="matches-stack" style={{ justifyContent: 'center' }}>
                    {final.map(m => (
                        <MatchNode
                            key={m.id}
                            match={m}
                            prediction={activePrediction?.matches[m.id]}
                            onClick={handleMatchClick}
                        />
                    ))}
                </div>
            </div>

            {/* Modal Integration */}
            {selectedMatch && (
                <EditorModal
                    match={selectedMatch}
                    prediction={activePrediction?.matches[selectedMatch.id]}
                    onClose={() => setSelectedMatch(null)}
                />
            )}

            {/* Toast Notification */}
            {toastMessage && (
                <Toast
                    message={toastMessage}
                    type="warning"
                    onClose={() => setToastMessage(null)}
                />
            )}

            <style jsx>{`
        .bracket-container {
          display: flex;
          gap: var(--space-lg);
          overflow-x: auto;
          padding: var(--space-md) 0;
          min-height: 80vh;
        }

        .round-column {
          display: flex;
          flex-direction: column;
          min-width: 180px;
        }

        .round-title {
          text-align: center;
          margin-bottom: var(--space-md);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-color);
          opacity: 0.6;
        }

        .matches-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
          flex: 1;
          justify-content: space-around;
        }
      `}</style>
        </div>
    );
}
