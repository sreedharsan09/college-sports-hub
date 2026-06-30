import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, hasFirebaseConfig } from '../firebase/config';
import { demoGetStoredUser, demoRegister, demoSignIn, demoSignOut } from '../services/demoStore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hasFirebaseConfig) {
      setUser(demoGetStoredUser());
      setLoading(false);
      return undefined;
    }

    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      const profileSnap = await getDoc(doc(db, 'users', firebaseUser.uid));
      const profile = profileSnap.exists() ? profileSnap.data() : {};
      setUser({
        id: firebaseUser.uid,
        name: firebaseUser.displayName || profile.name || 'Athlete',
        email: firebaseUser.email,
        role: profile.role || 'student',
        team: profile.team || 'Free Agent',
        sport: profile.sport || 'Football',
        playerId: profile.playerId || '',
        status: profile.status || 'Active',
      });
      setLoading(false);
    });
  }, []);

  const login = async ({ email, password, role }) => {
    if (!hasFirebaseConfig) {
      const signedIn = await demoSignIn(email, password, role);
      setUser(signedIn);
      return signedIn;
    }

    const credential = await signInWithEmailAndPassword(auth, email, password);
    const profileSnap = await getDoc(doc(db, 'users', credential.user.uid));
    const profile = profileSnap.data();

    if (role && profile?.role !== role) {
      await signOut(auth);
      throw new Error(`This account is not registered as ${role}.`);
    }

    return profile;
  };

  const register = async ({ name, email, password, sport, team, role = 'student', playerId = '' }) => {
    if (!hasFirebaseConfig) {
      const registered = await demoRegister({ name, email, password, sport, team, role, playerId });
      setUser(registered);
      return registered;
    }

    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name });
    const profile = {
      name,
      email,
      role,
      sport,
      team,
      playerId,
      status: 'Active',
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', credential.user.uid), profile);
    return { id: credential.user.uid, ...profile };
  };

  const logout = async () => {
    if (hasFirebaseConfig) {
      await signOut(auth);
    } else {
      await demoSignOut();
      setUser(null);
    }
  };

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return context;
}
