import { Match, MatchPrediction, Team } from '@/types';
import { INITIAL_MATCHES } from '@/data/matches';
import { TEAMS } from '@/data/teams';

// Define the tournament path topology
// Map of MatchID -> Source MatchIDs for Home and Away
const BRACKET_MAP: Record<string, { home: string; away: string }> = {
    'QF-1': { home: 'R16-1', away: 'R16-2' },
    'QF-2': { home: 'R16-3', away: 'R16-4' },
    'QF-3': { home: 'R16-5', away: 'R16-6' },
    'QF-4': { home: 'R16-7', away: 'R16-8' },
    'SF-1': { home: 'QF-1', away: 'QF-2' },
    'SF-2': { home: 'QF-3', away: 'QF-4' },
    'FINAL': { home: 'SF-1', away: 'SF-2' },
    '3RD': { home: 'SF-1', away: 'SF-2' }, // Special handling for losers
};

const getWinner = (matchId: string, prediction?: MatchPrediction, matchesSnapshot?: Match[]): Team | undefined => {
    if (!prediction) return undefined;

    // Find the match in the snapshot (or initial) to get the actual teams involved
    // *Important*: We need the teams that *played* in this match to know who won.
    // The 'initial' matches only have hardcoded teams for R16.
    // For later rounds, the teams are dynamic.
    // So we really need the *derived* match state to know who is Home/Away.

    // However, simpler approach:
    // If we assume the bracket is calculated top-down, we can pass the *current state of matches* into this function.
    const match = matchesSnapshot?.find(m => m.id === matchId) || INITIAL_MATCHES.find(m => m.id === matchId);
    if (!match || !match.homeTeam || !match.awayTeam) return undefined;

    if (prediction.homeScore > prediction.awayScore) return match.homeTeam;
    if (prediction.awayScore > prediction.homeScore) return match.awayTeam;

    // Penalties
    if (prediction.penaltyWinner === 'HOME') return match.homeTeam;
    if (prediction.penaltyWinner === 'AWAY') return match.awayTeam;

    return undefined;
};

const getLoser = (matchId: string, prediction?: MatchPrediction, matchesSnapshot?: Match[]): Team | undefined => {
    if (!prediction) return undefined;
    const match = matchesSnapshot?.find(m => m.id === matchId) || INITIAL_MATCHES.find(m => m.id === matchId);
    if (!match || !match.homeTeam || !match.awayTeam) return undefined;

    // Inverse of winner logic
    const winner = getWinner(matchId, prediction, matchesSnapshot);
    if (winner?.code === match.homeTeam.code) return match.awayTeam;
    if (winner?.code === match.awayTeam.code) return match.homeTeam;

    return undefined;
}

export const getNextRoundMatches = (predictions: Record<string, MatchPrediction>): Match[] => {
    // We must calculate rounds in order: R16 -> QF -> SF -> Final
    // We start with a clone of initial matches
    let currentMatches = [...INITIAL_MATCHES];

    // Helper to update a match with teams
    const updateMatch = (id: string, home?: Team, away?: Team) => {
        const idx = currentMatches.findIndex(m => m.id === id);
        if (idx !== -1) {
            currentMatches[idx] = {
                ...currentMatches[idx],
                homeTeam: home || TEAMS.TBD,
                awayTeam: away || TEAMS.TBD
            };
        }
    };

    // 1. Process Quarter Finals (Depend on R16)
    ['QF-1', 'QF-2', 'QF-3', 'QF-4'].forEach(qfId => {
        const sources = BRACKET_MAP[qfId];
        const homeTeam = getWinner(sources.home, predictions[sources.home], currentMatches);
        const awayTeam = getWinner(sources.away, predictions[sources.away], currentMatches);
        updateMatch(qfId, homeTeam, awayTeam);
    });

    // 2. Process Semi Finals (Depend on QF)
    ['SF-1', 'SF-2'].forEach(sfId => {
        const sources = BRACKET_MAP[sfId];
        const homeTeam = getWinner(sources.home, predictions[sources.home], currentMatches);
        const awayTeam = getWinner(sources.away, predictions[sources.away], currentMatches);
        updateMatch(sfId, homeTeam, awayTeam);
    });

    // 3. Process Final (Depend on SF Winners)
    const finalSources = BRACKET_MAP['FINAL'];
    const finalHome = getWinner(finalSources.home, predictions[finalSources.home], currentMatches);
    const finalAway = getWinner(finalSources.away, predictions[finalSources.away], currentMatches);
    updateMatch('FINAL', finalHome, finalAway);

    // 4. Process 3rd Place (Depend on SF Losers)
    const thirdSources = BRACKET_MAP['3RD'];
    const thirdHome = getLoser(thirdSources.home, predictions[thirdSources.home], currentMatches);
    const thirdAway = getLoser(thirdSources.away, predictions[thirdSources.away], currentMatches);
    updateMatch('3RD', thirdHome, thirdAway);

    return currentMatches;
};
