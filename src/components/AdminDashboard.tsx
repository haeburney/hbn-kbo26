/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TeamStanding, Match } from '../types';
import { KBO_TEAMS } from '../data/mockData';
import { Plus, Trash2, Save } from 'lucide-react';

interface AdminDashboardProps {
  standings: TeamStanding[];
  matches: Match[];
  onUpdateTeam: (teamId: string, data: Partial<TeamStanding>) => Promise<void>;
  onAddMatch: (data: Omit<Match, 'id'>) => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ standings, matches, onUpdateTeam, onAddMatch }) => {
  const [newMatch, setNewMatch] = useState<Omit<Match, 'id'>>({
    date: '',
    time: '18:30',
    homeTeam: KBO_TEAMS[0],
    awayTeam: KBO_TEAMS[1],
    stadium: '잠실야구장',
    ticketingOpen: '',
    ticketingUrl: ''
  });

  const handleAddMatch = async () => {
    await onAddMatch(newMatch);
    alert('경기가 추가되었습니다!');
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Standings Editor */}
      <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-6">순위 데이터 관리</h3>
        <div className="space-y-4">
          {standings.map(team => (
            <div key={team.team} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
              <span className="w-24 font-bold text-sm">{team.team}</span>
              <div className="flex gap-2 flex-1">
                <div className="flex-1">
                  <label className="text-[10px] text-slate-400 block">순위</label>
                  <input 
                    type="number" 
                    defaultValue={team.rank} 
                    onBlur={(e) => onUpdateTeam(team.team, { rank: parseInt(e.target.value) })}
                    className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] text-slate-400 block">승</label>
                  <input 
                    type="number" 
                    defaultValue={team.wins} 
                    onBlur={(e) => onUpdateTeam(team.team, { wins: parseInt(e.target.value) })}
                    className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] text-slate-400 block">패</label>
                  <input 
                    type="number" 
                    defaultValue={team.losses} 
                    onBlur={(e) => onUpdateTeam(team.team, { losses: parseInt(e.target.value) })}
                    className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Match Adder */}
      <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-6">새 경기 일정 추가</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 sm:col-span-1">
            <label className="text-xs font-bold text-slate-500 mb-1 block">날짜</label>
            <input 
              type="date" 
              onChange={e => setNewMatch({...newMatch, date: e.target.value})}
              className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm"
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className="text-xs font-bold text-slate-500 mb-1 block">시간</label>
            <input 
              type="time" 
              defaultValue="18:30"
              onChange={e => setNewMatch({...newMatch, time: e.target.value})}
              className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm"
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className="text-xs font-bold text-slate-500 mb-1 block">홈 팀</label>
            <select 
              onChange={e => setNewMatch({...newMatch, homeTeam: e.target.value})}
              className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm"
            >
              {KBO_TEAMS.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className="text-xs font-bold text-slate-500 mb-1 block">어웨이 팀</label>
            <select 
              onChange={e => setNewMatch({...newMatch, awayTeam: e.target.value})}
              className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm"
            >
              {KBO_TEAMS.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="text-xs font-bold text-slate-500 mb-1 block">예매 오픈 시간 (ISO)</label>
            <input 
              type="datetime-local" 
              onChange={e => setNewMatch({...newMatch, ticketingOpen: new Date(e.target.value).toISOString()})}
              className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm"
            />
          </div>
          <button 
            onClick={handleAddMatch}
            className="col-span-2 py-3 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            경기 일정 등록
          </button>
        </div>
      </section>
    </div>
  );
};
