/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TeamStanding {
  rank: number;
  team: string;
  gamesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  gameDiff: number;
  recentTen: string;
  streak: string;
}

export interface Match {
  id: string;
  date: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  stadium: string;
  ticketingOpen: string; // ISO string
  ticketingUrl: string;
}

export interface TicketingInfo {
  team: string;
  platform: 'Interpark' | 'Ticketlink' | 'Naver' | 'Other';
  url: string;
}

export interface UserSettings {
  favoriteTeam: string | null;
  notificationsEnabled: boolean;
  fcmToken?: string;
}
