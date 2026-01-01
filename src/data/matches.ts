import { Match } from '@/types';
import { TEAMS } from './teams';

// Helper to create initial match slots with IDs
export const INITIAL_MATCHES: Match[] = [
    // --- Round of 16 ---
    {
        id: 'R16-1',
        date: '2026-01-25',
        time: '17:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.MAR, // Placeholder: Winner Grp A
        awayTeam: TEAMS.TBD  // Placeholder: 3rd C/D/E
    },
    {
        id: 'R16-2',
        date: '2026-01-25',
        time: '20:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.NGA,
        awayTeam: TEAMS.TBD
    },
    {
        id: 'R16-3',
        date: '2026-01-26',
        time: '17:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.SEN,
        awayTeam: TEAMS.TBD
    },
    {
        id: 'R16-4',
        date: '2026-01-26',
        time: '20:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.EGY,
        awayTeam: TEAMS.TBD
    },
    {
        id: 'R16-5',
        date: '2026-01-27',
        time: '17:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.CIV,
        awayTeam: TEAMS.TBD
    },
    {
        id: 'R16-6',
        date: '2026-01-27',
        time: '20:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.ALG,
        awayTeam: TEAMS.TBD
    },
    {
        id: 'R16-7',
        date: '2026-01-28',
        time: '17:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.CMR,
        awayTeam: TEAMS.TBD
    },
    {
        id: 'R16-8',
        date: '2026-01-28',
        time: '20:00',
        round: 'R16',
        status: 'SCHEDULED',
        homeTeam: TEAMS.TUN,
        awayTeam: TEAMS.TBD
    },

    // --- Quarter Finals ---
    { id: 'QF-1', date: '2026-01-31', time: '17:00', round: 'QF', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },
    { id: 'QF-2', date: '2026-01-31', time: '20:00', round: 'QF', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },
    { id: 'QF-3', date: '2026-02-01', time: '17:00', round: 'QF', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },
    { id: 'QF-4', date: '2026-02-01', time: '20:00', round: 'QF', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },

    // --- Semi Finals ---
    { id: 'SF-1', date: '2026-02-04', time: '17:00', round: 'SF', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },
    { id: 'SF-2', date: '2026-02-04', time: '20:00', round: 'SF', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },

    // --- Third Place ---
    { id: '3RD', date: '2026-02-07', time: '20:00', round: '3RD', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },

    // --- Final ---
    { id: 'FINAL', date: '2026-02-08', time: '20:00', round: 'FINAL', status: 'SCHEDULED', homeTeam: TEAMS.TBD, awayTeam: TEAMS.TBD },
];
