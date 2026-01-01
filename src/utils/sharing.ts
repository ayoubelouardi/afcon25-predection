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
    console.log('🔒 Encoding prediction, JSON length:', json.length);

    // Use Base64 and make it URL-safe
    const compressed = LZString.compressToBase64(json);
    // Replace URL-unsafe characters: + -> -, / -> _, remove =
    const urlSafe = compressed.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
    console.log('🔒 Compressed to URL-safe Base64, length:', urlSafe.length);

    return urlSafe;
}

export function decodePrediction(code: string): Partial<Prediction> | null {
    console.log('🔓 Decoding prediction, code length:', code.length);
    try {
        // Restore URL-safe Base64 to standard Base64
        // Replace - -> +, _ -> /, and add padding if needed
        let base64 = code.replace(/-/g, '+').replace(/_/g, '/');
        // Add padding
        while (base64.length % 4) {
            base64 += '=';
        }

        // Try Base64 first (new format)
        let json = LZString.decompressFromBase64(base64);

        // Fallback to URI encoding (old format) if Base64 fails
        if (!json) {
            console.log('🔓 Base64 failed, trying URI encoding (old format)');
            json = LZString.decompressFromEncodedURIComponent(code);
        }

        console.log('🔓 Decompressed JSON:', json ? `${json.substring(0, 100)}...` : 'null');

        if (!json) {
            console.error('❌ Both decompression methods failed');
            return null;
        }

        const data: ShareableData = JSON.parse(json);
        console.log('🔓 Parsed data:', { userId: data.u, name: data.n, matchCount: Object.keys(data.m).length });

        // Reconstruct full MatchPrediction objects
        const matches: Record<string, any> = {};
        Object.entries(data.m).forEach(([matchId, min]) => {
            matches[matchId] = {
                homeScore: min.h,
                awayScore: min.a,
                penaltyWinner: min.p ? (min.p === 'H' ? 'HOME' : 'AWAY') : undefined
            };
        });

        const result = {
            userId: data.u,
            name: data.n,
            matches: matches,
            isLocked: true,
            createdAt: Date.now()
        };

        console.log('✅ Decoded prediction successfully');
        return result;

    } catch (e) {
        console.error("❌ Failed to decode prediction", e);
        return null;
    }
}
