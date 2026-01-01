// User Data Model
export interface User {
    username: string;
    language: 'en' | 'ar';
    createdAt: number;
}

// Match Data Model
export type MatchRound = 'R16' | 'QF' | 'SF' | '3RD' | 'FINAL';

export interface Team {
    code: string; // e.g., 'EGY', 'SEN'
    name: string;
    flag: string; // Path to flag image or emoji for now
}

export interface Match {
    id: string; // e.g., 'R16-1'
    date: string; // ISO string
    time: string; // HH:mm
    round: MatchRound;
    homeTeam?: Team; // Optional because might be TBD
    awayTeam?: Team;
    status: 'SCHEDULED' | 'LIVE' | 'FINISHED';
    score?: {
        home: number;
        away: number;
        penaltyWinner?: 'HOME' | 'AWAY'; // If draw after ET
    };
}

// Prediction Data Model
export interface MatchPrediction {
    homeScore: number;
    awayScore: number;
    penaltyWinner?: 'HOME' | 'AWAY'; // Required if scores are equal
}

export interface Prediction {
    id: string; // UUID
    userId: string; // User who owns this prediction
    name: string; // e.g. "My Winning Bracket"
    matches: Record<string, MatchPrediction>; // Map matchId -> Prediction
    isLocked: boolean;
    createdAt: number;
    lockedAt?: number;
}
