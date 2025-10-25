import type { Match, Player, Team, NewsArticle, ForumPost } from './types';

const players: Player[] = [
  { id: 'p1', name: 'Pardeep Narwal', imageUrl: '/players/p1.png', position: 'Raider', teamId: 't1', stats: { matchesPlayed: 153, totalRaids: 2619, successfulRaids: 1258, totalTackles: 64, successfulTackles: 24, totalPoints: 1577 }, achievements: ['MVP Season 5', 'Most Raid Points in a single season'] },
  { id: 'p2', name: 'Maninder Singh', imageUrl: '/players/p2.png', position: 'Raider', teamId: 't2', stats: { matchesPlayed: 122, totalRaids: 2011, successfulRaids: 994, totalTackles: 41, successfulTackles: 19, totalPoints: 1231 }, achievements: ['Super 10 King'] },
  { id: 'p3', name: 'Deepak Hooda', imageUrl: '/players/p3.png', position: 'All-Rounder', teamId: 't3', stats: { matchesPlayed: 157, totalRaids: 1934, successfulRaids: 742, totalTackles: 228, successfulTackles: 96, totalPoints: 1022 }, achievements: [] },
  { id: 'p4', name: 'Fazel Atrachali', imageUrl: '/players/p4.png', position: 'Defender', teamId: 't4', stats: { matchesPlayed: 146, totalRaids: 79, successfulRaids: 15, totalTackles: 739, successfulTackles: 424, totalPoints: 424 }, achievements: ['Best Defender Season 4 & 7'] },
  { id: 'p5', name: 'Pawan Sehrawat', imageUrl: '/players/p5.png', position: 'Raider', teamId: 't5', stats: { matchesPlayed: 105, totalRaids: 1642, successfulRaids: 864, totalTackles: 95, successfulTackles: 46, totalPoints: 1037 }, achievements: ['MVP Season 6'] },
  { id: 'p6', name: 'Naveen Kumar', imageUrl: '/players/p6.png', position: 'Raider', teamId: 't6', stats: { matchesPlayed: 85, totalRaids: 1485, successfulRaids: 846, totalTackles: 32, successfulTackles: 14, totalPoints: 934 }, achievements: ['MVP Season 7 & 8'] },
  { id: 'p7', name: 'Sandeep Narwal', imageUrl: '/players/p7.png', position: 'All-Rounder', teamId: 't1', stats: { matchesPlayed: 156, totalRaids: 1251, successfulRaids: 461, totalTackles: 579, successfulTackles: 348, totalPoints: 651 }, achievements: [] },
  { id: 'p8', name: 'Surjeet Singh', imageUrl: '/players/p8.png', position: 'Defender', teamId: 't2', stats: { matchesPlayed: 127, totalRaids: 30, successfulRaids: 8, totalTackles: 593, successfulTackles: 343, totalPoints: 351 }, achievements: [] },
  { id: 'p9', name: 'Ajay Thakur', imageUrl: '/players/p9.png', position: 'Raider', teamId: 't3', stats: { matchesPlayed: 120, totalRaids: 1618, successfulRaids: 652, totalTackles: 57, successfulTackles: 25, totalPoints: 816 }, achievements: [] },
  { id: 'p10', name: 'Nitesh Kumar', imageUrl: '/players/p10.png', position: 'Defender', teamId: 't4', stats: { matchesPlayed: 113, totalRaids: 12, successfulRaids: 2, totalTackles: 512, successfulTackles: 313, totalPoints: 313 }, achievements: [] },
  { id: 'p11', name: 'Vikash Kandola', imageUrl: '/players/p11.png', position: 'Raider', teamId: 't5', stats: { matchesPlayed: 101, totalRaids: 1373, successfulRaids: 602, totalTackles: 53, successfulTackles: 21, totalPoints: 691 }, achievements: [] },
  { id: 'p12', name: 'Manjeet Chhillar', imageUrl: '/players/p12.png', position: 'All-Rounder', teamId: 't6', stats: { matchesPlayed: 132, totalRaids: 1041, successfulRaids: 395, totalTackles: 588, successfulTackles: 391, totalPoints: 615 }, achievements: ['MVP Season 2'] },
];

const teams: Team[] = [
  { id: 't1', name: 'Patna Pirates', logoUrl: '/teams/t1.png', location: 'Patna', captain: 'Pardeep Narwal', coach: 'Ram Mehar Singh', wins: 95, losses: 60, draws: 13, winPercentage: 0.59, players: players.filter(p => p.teamId === 't1')},
  { id: 't2', name: 'Bengal Warriors', logoUrl: '/teams/t2.png', location: 'Kolkata', captain: 'Maninder Singh', coach: 'BC Ramesh', wins: 83, losses: 71, draws: 18, winPercentage: 0.52, players: players.filter(p => p.teamId === 't2') },
  { id: 't3', name: 'Jaipur Pink Panthers', logoUrl: '/teams/t3.png', location: 'Jaipur', captain: 'Deepak Hooda', coach: 'Sanjeev Kumar Baliyan', wins: 80, losses: 78, draws: 12, winPercentage: 0.50, players: players.filter(p => p.teamId === 't3') },
  { id: 't4', name: 'Puneri Paltan', logoUrl: '/teams/t4.png', location: 'Pune', captain: 'Fazel Atrachali', coach: 'Anup Kumar', wins: 73, losses: 81, draws: 16, winPercentage: 0.47, players: players.filter(p => p.teamId === 't4') },
  { id: 't5', name: 'Tamil Thalaivas', logoUrl: '/teams/t5.png', location: 'Chennai', captain: 'Pawan Sehrawat', coach: 'J Udaya Kumar', wins: 45, losses: 92, draws: 25, winPercentage: 0.35, players: players.filter(p => p.teamId === 't5') },
  { id: 't6', name: 'Dabang Delhi K.C.', logoUrl: '/teams/t6.png', location: 'Delhi', captain: 'Naveen Kumar', coach: 'Krishan Kumar Hooda', wins: 85, losses: 72, draws: 15, winPercentage: 0.53, players: players.filter(p => p.teamId === 't6') },
];

const matches: Match[] = [
  { id: 'm1', status: 'Completed', team1: { id:'t1', name: 'Patna Pirates', logoUrl: '/teams/t1.png', score: 38 }, team2: { id:'t2', name: 'Bengal Warriors', logoUrl: '/teams/t2.png', score: 29 }, date: '2023-12-10', time: '19:30', venue: 'Kanteerava Indoor Stadium', raidCount: 45, timeLeft: '00:00' },
  { id: 'm2', status: 'Ongoing', team1: { id:'t3', name: 'Jaipur Pink Panthers', logoUrl: '/teams/t3.png', score: 22 }, team2: { id:'t4', name: 'Puneri Paltan', logoUrl: '/teams/t4.png', score: 18 }, date: '2023-12-11', time: '20:30', venue: 'Thyagaraj Sports Complex', raidCount: 25, timeLeft: '12:34' },
  { id: 'm3', status: 'Upcoming', team1: { id:'t5', name: 'Tamil Thalaivas', logoUrl: '/teams/t5.png', score: 0 }, team2: { id:'t6', name: 'Dabang Delhi K.C.', logoUrl: '/teams/t6.png', score: 0 }, date: '2023-12-12', time: '19:30', venue: 'Gachibowli Indoor Stadium', raidCount: 0, timeLeft: '40:00' },
  { id: 'm4', status: 'Upcoming', team1: { id:'t1', name: 'Patna Pirates', logoUrl: '/teams/t1.png', score: 0 }, team2: { id:'t3', name: 'Jaipur Pink Panthers', logoUrl: '/teams/t3.png', score: 0 }, date: '2023-12-12', time: '20:30', venue: 'Gachibowli Indoor Stadium', raidCount: 0, timeLeft: '40:00' },
  { id: 'm5', status: 'Completed', team1: { id:'t2', name: 'Bengal Warriors', logoUrl: '/teams/t2.png', score: 42 }, team2: { id:'t5', name: 'Tamil Thalaivas', logoUrl: '/teams/t5.png', score: 42 }, date: '2023-12-09', time: '19:30', venue: 'Kanteerava Indoor Stadium', raidCount: 48, timeLeft: '00:00' },
  { id: 'm6', status: 'Ongoing', team1: { id:'t4', name: 'Puneri Paltan', logoUrl: '/teams/t4.png', score: 31 }, team2: { id:'t6', name: 'Dabang Delhi K.C.', logoUrl: '/teams/t6.png', score: 33 }, date: '2023-12-11', time: '19:30', venue: 'Thyagaraj Sports Complex', raidCount: 35, timeLeft: '05:11' },
];

const news: NewsArticle[] = [
  { id: 'n1', title: 'Pardeep Narwal Breaks Another Record', author: 'Kabaddi Times', date: '2023-12-10', imageUrl: '/news/n1.png', content: 'The "Record-Breaker" Pardeep Narwal added another feather to his cap by becoming the fastest player to reach 1500 raid points in the history of the league...', tags: ['Player Spotlight'] },
  { id: 'n2', title: 'Season 9: A Look at the New Rules', author: 'Pro Kabaddi Official', date: '2023-12-08', imageUrl: '/news/n2.png', content: 'This season introduces several exciting changes to the rules, including the "Super-Sub" and a new point system for do-or-die raids...', tags: ['League News'] },
  { id: 'n3', title: 'Jaipur vs. Puneri: A Defensive Masterclass', author: 'Sports Analyst', date: '2023-12-11', imageUrl: '/news/n3.png', content: 'Last night\'s match between the Jaipur Pink Panthers and Puneri Paltan was a treat for fans of defensive kabaddi. Both teams showcased incredible tackle techniques...', tags: ['Match Analysis'] },
  { id: 'n4', title: 'Can the Warriors Defend Their Title?', author: 'Fan Zone', date: '2023-12-09', imageUrl: '/news/n4.png', content: 'After a spectacular win in Season 7, the Bengal Warriors are back with a strong squad. We analyze their chances of lifting the trophy again...', tags: ['Match Analysis'] },
];

const forumPosts: ForumPost[] = [
  { id: 'f1', author: 'KabaddiKing123', avatarUrl: 'https://picsum.photos/seed/u1/40/40', timestamp: '2 hours ago', content: 'What a match between the Pirates and Warriors! Pardeep was on fire 🔥. Can anyone stop him this season?', likes: 15, replies: [
    { id: 'r1', author: 'BengalFan', avatarUrl: 'https://picsum.photos/seed/u2/40/40', timestamp: '1 hour ago', content: 'He was good, but our defense will be ready next time! Maninder will outscore him.' },
  ]},
  { id: 'f2', author: 'Defender_Dude', avatarUrl: 'https://picsum.photos/seed/u3/40/40', timestamp: '5 hours ago', content: 'The defensive display from Fazel Atrachali is just unreal. He\'s like a wall. Best defender in the world, no doubt.', likes: 22, replies: [] },
  { id: 'f3', author: 'NewbieFan', avatarUrl: 'https://picsum.photos/seed/u4/40/40', timestamp: '1 day ago', content: 'Can someone explain the do-or-die raid rule? I\'m new to Kabaddi!', likes: 5, replies: [
    { id: 'r2', author: 'Coach_K', avatarUrl: 'https://picsum.photos/seed/u5/40/40', timestamp: '22 hours ago', content: 'Welcome! It means if a team has two consecutive empty raids (raids with no points), the third raid is a "do-or-die" raid, where the raider MUST score a point, or they are out.' },
  ]},
];

export const getMatches = () => matches;
export const getMatchById = (id: string) => matches.find(m => m.id === id);
export const getTeams = () => teams;
export const getTeamById = (id: string) => teams.find(t => t.id === id);
export const getPlayers = () => players;
export const getPlayerById = (id: string) => players.find(p => p.id === id);
export const getNews = () => news;
export const getArticleById = (id: string) => news.find(n => n.id === id);
export const getForumPosts = () => forumPosts;
