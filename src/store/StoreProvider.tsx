'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { sessionLoaded } from '@/features/auth/sessionSlice';
import { readSession, SESSION_KEY } from '@/features/auth/sessionStorage';
import { makeStore } from './store';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);
  // Parts of a page that wake up later must still match the server's HTML, even when data has arrived by then.
  const [serverState] = useState(() => store.getState());

  useEffect(() => {
    const loadSession = () => store.dispatch(sessionLoaded(readSession()));
    /** Another tab signed in, signed out or renewed the session. */
    const followOtherTabs = ({ key }: StorageEvent) => {
      if (key === SESSION_KEY || key === null) loadSession();
    };
    loadSession();
    window.addEventListener('storage', followOtherTabs);
    return () => window.removeEventListener('storage', followOtherTabs);
  }, [store]);

  return <Provider store={store} serverState={serverState}>{children}</Provider>;
}
