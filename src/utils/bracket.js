"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNextRoundMatches = void 0;
var matches_1 = require("@/data/matches");
var teams_1 = require("@/data/teams");
// Define the tournament path topology
// Map of MatchID -> Source MatchIDs for Home and Away
var BRACKET_MAP = {
    'QF-1': { home: 'R16-1', away: 'R16-2' },
    'QF-2': { home: 'R16-3', away: 'R16-4' },
    'QF-3': { home: 'R16-5', away: 'R16-6' },
    'QF-4': { home: 'R16-7', away: 'R16-8' },
    'SF-1': { home: 'QF-1', away: 'QF-2' },
    'SF-2': { home: 'QF-3', away: 'QF-4' },
    'FINAL': { home: 'SF-1', away: 'SF-2' },
    '3RD': { home: 'SF-1', away: 'SF-2' }, // Special handling for losers
};
var getWinner = function (matchId, prediction, matchesSnapshot) {
    if (!prediction)
        return undefined;
    // Find the match in the snapshot (or initial) to get the actual teams involved
    // *Important*: We need the teams that *played* in this match to know who won.
    // The 'initial' matches only have hardcoded teams for R16.
    // For later rounds, the teams are dynamic.
    // So we really need the *derived* match state to know who is Home/Away.
    // However, simpler approach:
    // If we assume the bracket is calculated top-down, we can pass the *current state of matches* into this function.
    var match = (matchesSnapshot === null || matchesSnapshot === void 0 ? void 0 : matchesSnapshot.find(function (m) { return m.id === matchId; })) || matches_1.INITIAL_MATCHES.find(function (m) { return m.id === matchId; });
    if (!match || !match.homeTeam || !match.awayTeam)
        return undefined;
    if (prediction.homeScore > prediction.awayScore)
        return match.homeTeam;
    if (prediction.awayScore > prediction.homeScore)
        return match.awayTeam;
    // Penalties
    if (prediction.penaltyWinner === 'HOME')
        return match.homeTeam;
    if (prediction.penaltyWinner === 'AWAY')
        return match.awayTeam;
    return undefined;
};
var getLoser = function (matchId, prediction, matchesSnapshot) {
    if (!prediction)
        return undefined;
    var match = (matchesSnapshot === null || matchesSnapshot === void 0 ? void 0 : matchesSnapshot.find(function (m) { return m.id === matchId; })) || matches_1.INITIAL_MATCHES.find(function (m) { return m.id === matchId; });
    if (!match || !match.homeTeam || !match.awayTeam)
        return undefined;
    // Inverse of winner logic
    var winner = getWinner(matchId, prediction, matchesSnapshot);
    if ((winner === null || winner === void 0 ? void 0 : winner.code) === match.homeTeam.code)
        return match.awayTeam;
    if ((winner === null || winner === void 0 ? void 0 : winner.code) === match.awayTeam.code)
        return match.homeTeam;
    return undefined;
};
var getNextRoundMatches = function (predictions) {
    // We must calculate rounds in order: R16 -> QF -> SF -> Final
    // We start with a clone of initial matches
    var currentMatches = __spreadArray([], matches_1.INITIAL_MATCHES, true);
    // Helper to update a match with teams
    var updateMatch = function (id, home, away) {
        var idx = currentMatches.findIndex(function (m) { return m.id === id; });
        if (idx !== -1) {
            currentMatches[idx] = __assign(__assign({}, currentMatches[idx]), { homeTeam: home || teams_1.TEAMS.TBD, awayTeam: away || teams_1.TEAMS.TBD });
        }
    };
    // 1. Process Quarter Finals (Depend on R16)
    ['QF-1', 'QF-2', 'QF-3', 'QF-4'].forEach(function (qfId) {
        var sources = BRACKET_MAP[qfId];
        var homeTeam = getWinner(sources.home, predictions[sources.home], currentMatches);
        var awayTeam = getWinner(sources.away, predictions[sources.away], currentMatches);
        updateMatch(qfId, homeTeam, awayTeam);
    });
    // 2. Process Semi Finals (Depend on QF)
    ['SF-1', 'SF-2'].forEach(function (sfId) {
        var sources = BRACKET_MAP[sfId];
        var homeTeam = getWinner(sources.home, predictions[sources.home], currentMatches);
        var awayTeam = getWinner(sources.away, predictions[sources.away], currentMatches);
        updateMatch(sfId, homeTeam, awayTeam);
    });
    // 3. Process Final (Depend on SF Winners)
    var finalSources = BRACKET_MAP['FINAL'];
    var finalHome = getWinner(finalSources.home, predictions[finalSources.home], currentMatches);
    var finalAway = getWinner(finalSources.away, predictions[finalSources.away], currentMatches);
    updateMatch('FINAL', finalHome, finalAway);
    // 4. Process 3rd Place (Depend on SF Losers)
    var thirdSources = BRACKET_MAP['3RD'];
    var thirdHome = getLoser(thirdSources.home, predictions[thirdSources.home], currentMatches);
    var thirdAway = getLoser(thirdSources.away, predictions[thirdSources.away], currentMatches);
    updateMatch('3RD', thirdHome, thirdAway);
    return currentMatches;
};
exports.getNextRoundMatches = getNextRoundMatches;
