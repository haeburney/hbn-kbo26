import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { Trophy, Calendar, MapPin, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface KBOMatch {
  id: string;
  date: string;
  time: string;
  play: string;
  stadium: string;
  updatedAt: string;
}

export const KBOBoard: React.FC = () => {
  const [matches, setMatches] = useState<KBOMatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 최근 경기 10개 가져오기
    const q = query(
      collection(db, 'kbo_matches'),
      orderBy('date', 'desc'),
      limit(10)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const matchData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as KBOMatch[];
      
      setMatches(matchData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching KBO data:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Trophy className="text-amber-500" />
          KBO 경기 일정 및 결과
        </h2>
        <span className="text-xs text-slate-500">
          마지막 업데이트: {matches[0]?.updatedAt ? format(new Date(matches[0].updatedAt), 'HH:mm:ss') : '-'}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {matches.map((match) => (
          <div 
            key={match.id} 
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Calendar size={14} />
                {match.date}
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                <Clock size={14} />
                {match.time}
              </div>
            </div>

            <div className="text-center py-4 border-y border-slate-50 my-4">
              <div className="text-lg font-bold text-slate-800">
                {match.play}
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={14} />
              {match.stadium}
            </div>
          </div>
        ))}
      </div>

      {matches.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          데이터가 없습니다. 크롤러가 실행될 때까지 기다려 주세요.
        </div>
      )}
    </div>
  );
};
