export type Match = {
  id: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  team1: {
    id: string;
    name: string;
    logoUrl: string;
    score: number;
  };
  team2: {
    id:string;
    name: string;
    logoUrl: string;
    score: number;
  };
  date: string;
  time: string;
  venue: string;
  raidCount: number;
  timeLeft: string;
};

export type Player = {
  id: string;
  name: string;
  imageUrl: string;
  position: 'Raider' | 'Defender' | 'All-Rounder';
  stats: {
    matchesPlayed: number;
    totalRaids: number;
    successfulRaids: number;
    totalTackles: number;
    successfulTackles: number;
    totalPoints: number;
  };
  achievements: string[];
  teamId: string;
};

export type Team = {
  id: string;
  name: string;
  logoUrl: string;
  location: string;
  captain: string;
  coach: string;
  wins: number;
  losses: number;
  draws: number;
  winPercentage: number;
  players: Player[];
};

export type NewsArticle = {
  id: string;
  title: string;
  author: string;
  date: string;
  imageUrl: string;
  content: string;
  tags: ('League News' | 'Match Analysis' | 'Player Spotlight')[];
};

export type ForumPost = {
  id: string;
  author: string;
  avatarUrl: string;
  timestamp: string;
  content: string;
  likes: number;
  replies: {
    id: string;
    author: string;
    avatarUrl: string;
    timestamp: string;
    content: string;
  }[];
};
