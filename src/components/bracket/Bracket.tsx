"use client";

import { useState } from "react";
import { useEditorStore } from "@/store/useEditorStore";
import { INITIAL_MATCHES } from "@/data/matches";
import { getNextRoundMatches } from "@/utils/bracket";
import { Match } from "@/types";
import MatchNode from "./MatchNode";
import EditorModal from "@/components/editor/EditorModal";

export default function Bracket() {
    const { currentPrediction } = useEditorStore();
    const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

    // Combine initial matches + prediction logic
    const matches = currentPrediction
        ? getNextRoundMatches(currentPrediction.matches)
        : INITIAL_MATCHES;

    const handleMatchClick = (matchId: string) => {
        const match = matches.find(m => m.id === matchId);
        if (!match) return;

        // Prevent editing if teams aren't determined yet (optional, but good UX)
        // Actually, user *can* predict placeholders if they want, but better to enforce logic.
        // Spec says "Predict all knockout". Placeholder prediction is fine.

        // However, if match is locked (global lock), prevent.
        if (currentPrediction?.isLocked) {
            alert("Prediction is locked!");
            return;
        }

        setSelectedMatch(match);
    };

    const r16 = matches.filter(m => m.round === 'R16');
    const qf = matches.filter(m => m.round === 'QF');
    const sf = matches.filter(m => m.round === 'SF');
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
                            prediction={currentPrediction?.matches[m.id]}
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
                            prediction={currentPrediction?.matches[m.id]}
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
                            prediction={currentPrediction?.matches[m.id]}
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
                            prediction={currentPrediction?.matches[m.id]}
                            onClick={handleMatchClick}
                        />
                    ))}
                </div>
            </div>

            {/* Modal Integration */}
            {selectedMatch && (
                <EditorModal
                    match={selectedMatch}
                    prediction={currentPrediction?.matches[selectedMatch.id]}
                    onClose={() => setSelectedMatch(null)}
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
