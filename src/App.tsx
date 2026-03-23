/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LayoutDashboard, Calendar, Ticket, Settings, Trophy, LogIn, LogOut, User as UserIcon, ShieldCheck } from 'lucide-react';
import { StandingsTable } from './components/StandingsTable';
import { MatchScheduler } from './components/MatchScheduler';
import { TicketingLinks } from './components/TicketingLinks';
import { UserSettings } from './components/UserSettings';
import { AdminDashboard } from './components/AdminDashboard';
import { KBOBoard } from './components/KBOBoard';
import { motion, AnimatePresence } from 'motion/react';
import { useKBOData } from './hooks/useFirebase';
import { signIn, logOut } from './firebase';

type Tab = 'dashboard' | 'live' | 'schedule' | 'ticketing' | 'settings' | 'admin';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const { standings, matches, user, userSettings, loading, updateSettings, requestNotificationPermission, updateTeam, addMatch } = useKBOData();

  const isAdmin = user?.email === '4ckdnjssu@gmail.com';

  const renderContent = () => {
    if (loading) return <div className="flex items-center justify-center h-64 text-slate-400 font-bold">로딩 중...</div>;

    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <Trophy size={20} className="text-amber-500" />
              <h2 className="text-xl font-black text-slate-900 tracking-tight">2026 KBO 정규시즌 순위</h2>
            </div>
            <StandingsTable standings={standings} />
          </motion.div>
        );
      case 'live':
        return (
          <motion.div
            key="live"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <KBOBoard />
          </motion.div>
        );
      case 'schedule':
        return (
          <motion.div
            key="schedule"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="text-xl font-black text-slate-900 tracking-tight">경기 일정</h2>
            <MatchScheduler matches={matches} />
          </motion.div>
        );
      case 'ticketing':
        return (
          <motion.div
            key="ticketing"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="text-xl font-black text-slate-900 tracking-tight">구단별 예매처</h2>
            <TicketingLinks />
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div
            key="settings"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="text-xl font-black text-slate-900 tracking-tight">마이 페이지</h2>
            {user ? (
              <UserSettings 
                settings={userSettings} 
                onUpdate={updateSettings} 
                onRequestPermission={requestNotificationPermission} 
              />
            ) : (
              <div className="bg-white p-8 rounded-3xl border border-slate-100 text-center space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                  <UserIcon size={32} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">로그인이 필요합니다</h3>
                  <p className="text-sm text-slate-400">관심 구단 설정 및 알림을 받으려면 로그인하세요.</p>
                </div>
                <button
                  onClick={signIn}
                  className="w-full py-3 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
                >
                  <LogIn size={18} />
                  Google로 로그인
                </button>
              </div>
            )}
          </motion.div>
        );
      case 'admin':
        return (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="text-xl font-black text-slate-900 tracking-tight">관리자 대시보드</h2>
            <AdminDashboard 
              standings={standings} 
              matches={matches} 
              onUpdateTeam={updateTeam} 
              onAddMatch={addMatch} 
            />
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 font-sans selection:bg-slate-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <Trophy size={18} className="text-white" />
            </div>
            <h1 className="text-lg font-black text-slate-900 tracking-tighter">KBO 2026 GUIDE</h1>
          </div>
          <div className="flex items-center gap-4">
            {user && (
              <button onClick={logOut} className="text-slate-400 hover:text-slate-900 transition-colors">
                <LogOut size={18} />
              </button>
            )}
            <div className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md uppercase tracking-widest">
              Beta v1.0
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 pt-8">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-t border-slate-100 px-6 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <NavButton 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            icon={<LayoutDashboard size={20} />}
            label="순위"
          />
          <NavButton 
            active={activeTab === 'live'} 
            onClick={() => setActiveTab('live')}
            icon={<Trophy size={20} />}
            label="라이브"
          />
          <NavButton 
            active={activeTab === 'schedule'} 
            onClick={() => setActiveTab('schedule')}
            icon={<Calendar size={20} />}
            label="일정"
          />
          <NavButton 
            active={activeTab === 'ticketing'} 
            onClick={() => setActiveTab('ticketing')}
            icon={<Ticket size={20} />}
            label="예매"
          />
          {isAdmin ? (
            <NavButton 
              active={activeTab === 'admin'} 
              onClick={() => setActiveTab('admin')}
              icon={<ShieldCheck size={20} />}
              label="관리"
            />
          ) : (
            <NavButton 
              active={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')}
              icon={<Settings size={20} />}
              label="설정"
            />
          )}
        </div>
      </nav>
    </div>
  );
}

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function NavButton({ active, onClick, icon, label }: NavButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${
        active ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
      }`}
    >
      <div className={`p-1.5 rounded-xl transition-all ${active ? 'bg-slate-100' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-indicator"
          className="w-1 h-1 bg-slate-900 rounded-full mt-0.5"
        />
      )}
    </button>
  );
}

