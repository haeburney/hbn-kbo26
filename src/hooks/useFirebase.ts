/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, doc, setDoc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';
import { db, auth, messaging } from '../firebase';
import { getToken } from 'firebase/messaging';
import { TeamStanding, Match, UserSettings } from '../types';

export function useKBOData() {
  const [standings, setStandings] = useState<TeamStanding[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [userSettings, setUserSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Fetch user settings
        const settingsRef = doc(db, 'subscriptions', currentUser.uid);
        const settingsSnap = await getDoc(settingsRef);
        if (settingsSnap.exists()) {
          setUserSettings(settingsSnap.data() as UserSettings);
        } else {
          // Initialize default settings
          const defaultSettings: UserSettings = {
            favoriteTeam: null,
            notificationsEnabled: false
          };
          await setDoc(settingsRef, { ...defaultSettings, userId: currentUser.uid });
          setUserSettings(defaultSettings);
        }
      } else {
        setUserSettings(null);
      }
      setLoading(false);
    });

    const unsubStandings = onSnapshot(query(collection(db, 'teams'), orderBy('rank', 'asc')), (snapshot) => {
      const data = snapshot.docs.map(doc => doc.data() as TeamStanding);
      setStandings(data);
    });

    const unsubMatches = onSnapshot(query(collection(db, 'matches'), orderBy('date', 'asc')), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Match));
      setMatches(data);
    });

    return () => {
      unsubAuth();
      unsubStandings();
      unsubMatches();
    };
  }, []);

  const updateSettings = async (settings: Partial<UserSettings>) => {
    if (!user) return;
    const settingsRef = doc(db, 'subscriptions', user.uid);
    await setDoc(settingsRef, settings, { merge: true });
    setUserSettings(prev => prev ? { ...prev, ...settings } : null);
  };

  const requestNotificationPermission = async () => {
    if (!messaging || !user) return;
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        const token = await getToken(messaging, { vapidKey: import.meta.env.VITE_FIREBASE_CLOUD_MESSAGE_KEY }); // User needs to provide this
        await updateSettings({ notificationsEnabled: true, fcmToken: token } as any);
        return true;
      }
    } catch (error) {
      console.error('FCM Error:', error);
    }
    return false;
  };

  const updateTeam = async (teamId: string, data: Partial<TeamStanding>) => {
    if (!user) return;
    const teamRef = doc(db, 'teams', teamId);
    await setDoc(teamRef, data, { merge: true });
  };

  const addMatch = async (data: Omit<Match, 'id'>) => {
    if (!user) return;
    const matchesRef = collection(db, 'matches');
    await setDoc(doc(matchesRef), data);
  };

  const deleteMatch = async (matchId: string) => {
    if (!user) return;
    await setDoc(doc(db, 'matches', matchId), { deleted: true }, { merge: true }); // Soft delete or use deleteDoc
  };

  return { standings, matches, user, userSettings, loading, updateSettings, requestNotificationPermission, updateTeam, addMatch, deleteMatch };
}
