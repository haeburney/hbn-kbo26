/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TeamStanding } from '../types';
import { Tooltip } from './Tooltip';

interface StandingsTableProps {
  standings: TeamStanding[];
}

export const StandingsTable: React.FC<StandingsTableProps> = ({ standings }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-100">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
          <tr>
            <th className="px-4 py-3 font-semibold">순위</th>
            <th className="px-4 py-3 font-semibold">팀명</th>
            <th className="px-4 py-3 font-semibold">경기</th>
            <th className="px-4 py-3 font-semibold">승</th>
            <th className="px-4 py-3 font-semibold">패</th>
            <th className="px-4 py-3 font-semibold">무</th>
            <th className="px-4 py-3 font-semibold">
              <Tooltip text="승리한 경기 수를 전체 경기 수로 나눈 값입니다.">
                승률
              </Tooltip>
            </th>
            <th className="px-4 py-3 font-semibold">
              <Tooltip text="1위 팀과의 승차 차이입니다.">
                게임차
              </Tooltip>
            </th>
            <th className="px-4 py-3 font-semibold">연속</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {standings.length > 0 ? standings.map((team) => (
            <tr key={team.team} className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-4 font-bold text-slate-900">{team.rank}</td>
              <td className="px-4 py-4 font-medium text-slate-900">{team.team}</td>
              <td className="px-4 py-4 text-slate-600">{team.gamesPlayed}</td>
              <td className="px-4 py-4 text-slate-600">{team.wins}</td>
              <td className="px-4 py-4 text-slate-600">{team.losses}</td>
              <td className="px-4 py-4 text-slate-600">{team.draws}</td>
              <td className="px-4 py-4 text-slate-900 font-medium">{team.winRate.toFixed(3)}</td>
              <td className="px-4 py-4 text-slate-600">{team.gameDiff}</td>
              <td className="px-4 py-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  team.streak.includes('승') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                }`}>
                  {team.streak}
                </span>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan={9} className="px-4 py-8 text-center text-slate-400 font-medium">
                순위 데이터가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
