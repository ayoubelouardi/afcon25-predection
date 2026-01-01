import LZString from 'lz-string';
import { MatchPrediction, Prediction } from '@/types';

// We only need to share the matches, name, and user ID.
// To keep URL short, we can strip some data.
interface ShareableData {
    u: string; // userId / creator name
    n: string; // prediction name
    m: Record<string, MinifiedMatch>; // matches
}

interface MinifiedMatch {
    h: number; // homeScore
    a: number; // awayScore
    p?: 'H' | 'A'; // penaltyWinner (Home/Away)
}

export function encodePrediction(prediction: Prediction): string {
    const minifiedMatches: Record<string, MinifiedMatch> = {};

    Object.entries(prediction.matches).forEach(([matchId, pred]) => {
        const min: MinifiedMatch = {
            h: pred.homeScore,
            a: pred.awayScore,
        };
        if (pred.penaltyWinner) {
            min.p = pred.penaltyWinner === 'HOME' ? 'H' : 'A';
        }
        minifiedMatches[matchId] = min;
    });

    const data: ShareableData = {
        u: prediction.userId,
        n: prediction.name,
        m: minifiedMatches
    };

    const json = JSON.stringify(data);
    return LZString.compressToEncodedURIComponent(json);
}

export function decodePrediction(code: string): Partial<Prediction> | null {
    try {
        const json = LZString.decompressFromEncodedURIComponent(code);
        if (!json) return null;

        const data: ShareableData = JSON.parse(json);

        // Reconstruct full MatchPrediction objects
        const matches: Record<string, any> = {};
        Object.entries(data.m).forEach(([matchId, min]) => {
            matches[matchId] = {
                homeScore: min.h,
                awayScore: min.a,
                penaltyWinner: min.p ? (min.p === 'H' ? 'HOME' : 'AWAY') : undefined
            };
        });

        return {
            userId: data.u,
            name: data.n,
            matches: matches,
            isLocked: true, // Shared predictions are always locked view
            createdAt: Date.now() // Treat as new local copy or we could encode this too
        };

    } catch (e) {
        console.error("Failed to decode prediction", e);
        return null;
    }
}
