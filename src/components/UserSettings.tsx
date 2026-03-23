/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { KBO_TEAMS } from '../data/mockData';
import { Bell, Heart, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserSettings as UserSettingsType } from '../types';

interface UserSettingsProps {
  settings: UserSettingsType | null;
  onUpdate: (settings: Partial<UserSettingsType>) => Promise<void>;
  onRequestPermission: () => Promise<boolean | undefined>;
}

export const UserSettings: React.FC<UserSettingsProps> = ({ settings, onUpdate, onRequestPermission }) => {
  const [showToast, setShowToast] = useState(false);

  const triggerToast = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleToggleNotifications = async () => {
    if (!settings?.notificationsEnabled) {
      const granted = await onRequestPermission();
      if (granted) triggerToast();
    } else {
      await onUpdate({ notificationsEnabled: false });
    }
  };

  return (
    <div className="space-y-8">
      {/* Favorite Team Selection */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Heart size={18} className="text-rose-500 fill-rose-500" />
          <h3 className="text-lg font-bold text-slate-900">관심 구단 설정</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {KBO_TEAMS.map(team => (
            <button
              key={team}
              onClick={async () => {
                await onUpdate({ favoriteTeam: team });
                triggerToast();
              }}
              className={`px-3 py-3 rounded-xl text-xs font-bold transition-all ${
                settings?.favoriteTeam === team
                  ? 'bg-slate-900 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-600 border border-slate-100 hover:border-slate-300'
              }`}
            >
              {team}
            </button>
          ))}
        </div>
      </section>

      {/* Notification Toggle */}
      <section className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl ${settings?.notificationsEnabled ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-400'}`}>
              <Bell size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">경기 알림 받기</h3>
              <p className="text-[10px] text-slate-400 font-medium">경기 시작 및 예매 오픈 알림</p>
            </div>
          </div>
          <button
            onClick={handleToggleNotifications}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              settings?.notificationsEnabled ? 'bg-emerald-500' : 'bg-slate-300'
            }`}
          >
            <motion.div
              animate={{ x: settings?.notificationsEnabled ? 24 : 4 }}
              className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
            />
          </button>
        </div>
      </section>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-3 bg-slate-900 text-white rounded-2xl shadow-2xl z-[100]"
          >
            <CheckCircle2 size={18} className="text-emerald-400" />
            <span className="text-sm font-bold">설정이 저장되었습니다.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
