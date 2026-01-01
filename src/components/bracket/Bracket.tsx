"use client";

import { useEditorStore } from "@/store/useEditorStore";
import { INITIAL_MATCHES } from "@/data/matches";
import { getNextRoundMatches } from "@/utils/bracket";
import MatchNode from "./MatchNode";

export default function Bracket() {
    const { currentPrediction } = useEditorStore();

    // Combine initial matches + prediction logic to get current state of all rounds
    // If we have a prediction, use its internal matches to drive `getNextRoundMatches`
    // But wait, `getNextRoundMatches` generates the Match Objects (who plays who).
    // The `currentPrediction.matches` holds the scores.

    const matches = currentPrediction
        ? getNextRoundMatches(currentPrediction.matches)
        : INITIAL_MATCHES; // Default start state

    // Filter matches by round
    const r16 = matches.filter(m => m.round === 'R16');
    const qf = matches.filter(m => m.round === 'QF');
    const sf = matches.filter(m => m.round === 'SF');
    const final = matches.filter(m => m.round === 'FINAL');
    // const third = matches.filter(m => m.round === '3RD'); // Render separately or below

    return (
        <div className="bracket-container">
            {/* Round of 16 Column */}
            <div className="round-column r16">
                <h3 className="round-title">Round of 16</h3>
                <div className="matches-stack">
                    {r16.map(m => (
                        <MatchNode key={m.id} match={m} prediction={currentPrediction?.matches[m.id]} />
                    ))}
                </div>
            </div>

            {/* Quarter Finals Column */}
            <div className="round-column qf">
                <h3 className="round-title">Quarter Finals</h3>
                <div className="matches-stack" style={{ justifyContent: 'space-around' }}>
                    {qf.map(m => (
                        <MatchNode key={m.id} match={m} prediction={currentPrediction?.matches[m.id]} />
                    ))}
                </div>
            </div>

            {/* Semi Finals Column */}
            <div className="round-column sf">
                <h3 className="round-title">Semi Finals</h3>
                <div className="matches-stack" style={{ justifyContent: 'space-around' }}>
                    {sf.map(m => (
                        <MatchNode key={m.id} match={m} prediction={currentPrediction?.matches[m.id]} />
                    ))}
                </div>
            </div>

            {/* Final Column */}
            <div className="round-column final">
                <h3 className="round-title">Final</h3>
                <div className="matches-stack" style={{ justifyContent: 'center' }}>
                    {final.map(m => (
                        <MatchNode key={m.id} match={m} prediction={currentPrediction?.matches[m.id]} />
                    ))}
                </div>
            </div>

            <style jsx>{`
        .bracket-container {
          display: flex;
          gap: var(--space-lg);
          overflow-x: auto; /* Allow scrolling on mobile */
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
          gap: 20px; /* R16 Gap */
          flex: 1;
          justify-content: space-around; /* Distribute vertically */
        }
        
        /* Custom spacing for rounds to align visually */
        /* This is a simple flex distribution. For perfect lines, we'd need exact heights or logic */
        /* R16 has 8 items. QF has 4. SF 2. Final 1. */
        
      `}</style>
        </div>
    );
}
