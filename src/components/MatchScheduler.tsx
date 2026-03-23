/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Match } from '../types';
import { Calendar, MapPin, Ticket, Bell } from 'lucide-react';
import { motion } from 'motion/react';

interface MatchSchedulerProps {
  matches: Match[];
}

export const MatchScheduler: React.FC<MatchSchedulerProps> = ({ matches }) => {
  const dates = Array.from(new Set(matches.map(m => m.date))).sort() as string[];
  const [selectedDate, setSelectedDate] = useState<string>(dates[0] || '');

  const handleRemindMe = (match: Match) => {
    if (!('Notification' in window)) {
      alert('이 브라우저는 알림을 지원하지 않습니다.');
      return;
    }

    if (Notification.permission !== 'granted') {
      alert('설정 탭에서 알림 권한을 먼저 허용해주세요.');
      return;
    }

    const openTime = new Date(match.ticketingOpen).getTime();
    const now = new Date().getTime();
    const delay = openTime - now;

    if (delay <= 0) {
      alert('이미 예매가 오픈된 경기입니다.');
      return;
    }

    // Schedule a local notification (Note: this only works if the tab stays open)
    // For a real app, this should be handled by a server-side cron job sending FCM.
    setTimeout(() => {
      new Notification('KBO 예매 알림!', {
        body: `${match.homeTeam} vs ${match.awayTeam} 예매가 지금 오픈되었습니다!`,
        icon: '/favicon.ico'
      });
    }, delay);

    alert(`${new Date(match.ticketingOpen).toLocaleString()}에 알림이 예약되었습니다. (탭을 유지해야 합니다)`);
  };

  const filteredMatches = matches.filter(m => m.date === selectedDate);

  return (
    <div className="space-y-6">
      {/* Date Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {dates.map(date => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              selectedDate === date
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {date.split('-')[1]}월 {date.split('-')[2]}일
          </button>
        ))}
      </div>

      {/* Match List */}
      <div className="grid gap-4">
        {filteredMatches.length > 0 ? filteredMatches.map((match, idx) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <Calendar size={14} />
                {match.time}
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <MapPin size={14} />
                {match.stadium}
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex-1 text-center">
                <div className="w-12 h-12 bg-slate-100 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-slate-400 text-xs">
                  {match.awayTeam}
                </div>
                <div className="text-sm font-bold text-slate-900">{match.awayTeam}</div>
                <div className="text-[10px] text-slate-400 font-medium">AWAY</div>
              </div>
              
              <div className="px-4 text-slate-200 font-black text-2xl">VS</div>

              <div className="flex-1 text-center">
                <div className="w-12 h-12 bg-slate-900 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-white text-xs">
                  {match.homeTeam}
                </div>
                <div className="text-sm font-bold text-slate-900">{match.homeTeam}</div>
                <div className="text-[10px] text-slate-400 font-medium">HOME</div>
              </div>
            </div>

            <div className="flex gap-2">
              <a
                href={match.ticketingUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-50 text-slate-900 rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors"
              >
                <Ticket size={16} />
                예매하기
              </a>
              <button 
                onClick={() => handleRemindMe(match)}
                className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:text-slate-900 hover:bg-slate-100 transition-all group"
              >
                <Bell size={18} className="group-active:scale-90 transition-transform" />
              </button>
            </div>
          </motion.div>
        )) : (
          <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center text-slate-400 font-medium">
            해당 날짜에 경기가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};
