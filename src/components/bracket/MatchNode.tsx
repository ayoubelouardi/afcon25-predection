import { Match, MatchPrediction, Team } from "@/types";

interface MatchNodeProps {
    match: Match;
    prediction?: MatchPrediction;
    onClick?: (matchId: string) => void;
}

export default function MatchNode({ match, prediction, onClick }: MatchNodeProps) {
    const homeTeam = match.homeTeam;
    const awayTeam = match.awayTeam;

    // Helper to get score display
    const getScore = (isHome: boolean) => {
        if (!prediction) return "-";
        return isHome ? prediction.homeScore : prediction.awayScore;
    };

    // Helper to check winner for styling
    const isWinner = (teamCode?: string) => {
        if (!prediction || !teamCode) return false;
        // Simple logic: higher score or penalty winner
        if (prediction.homeScore > prediction.awayScore && teamCode === homeTeam?.code) return true;
        if (prediction.awayScore > prediction.homeScore && teamCode === awayTeam?.code) return true;
        if (prediction.penaltyWinner === 'HOME' && teamCode === homeTeam?.code) return true;
        if (prediction.penaltyWinner === 'AWAY' && teamCode === awayTeam?.code) return true;
        return false;
    };

    return (
        <div className="match-node" onClick={() => onClick?.(match.id)}>
            <div className={`team-row ${isWinner(homeTeam?.code) ? 'winner' : ''}`}>
                <span className="flag">{homeTeam?.flag || '🏳️'}</span>
                <span className="name">{homeTeam?.name || 'TBD'}</span>
                <span className="score">{getScore(true)}</span>
            </div>
            <div className={`team-row ${isWinner(awayTeam?.code) ? 'winner' : ''}`}>
                <span className="flag">{awayTeam?.flag || '🏳️'}</span>
                <span className="name">{awayTeam?.name || 'TBD'}</span>
                <span className="score">{getScore(false)}</span>
            </div>

            <style jsx>{`
        .match-node {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 8px;
          width: 160px; /* Fixed width for bracket alignment */
          font-size: 0.85rem;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }

        .match-node:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          border-color: var(--primary);
        }

        .team-row {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px;
          border-radius: 4px;
        }

        .team-row.winner {
          background: rgba(0, 135, 81, 0.1); /* Primary color low opacity */
          font-weight: 700;
        }

        .flag {
          font-size: 1.1em;
        }

        .name {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .score {
          font-family: var(--font-mono);
          font-weight: 600;
          background: rgba(0,0,0,0.05);
          padding: 2px 6px;
          border-radius: 4px;
          min-width: 24px;
          text-align: center;
        }
      `}</style>
        </div>
    );
}
