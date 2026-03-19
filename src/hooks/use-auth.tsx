'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';

type User = {
    userType: 'personal' | 'business';
    businessSlug?: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null; // The currently active user
  personalUser: User | null;
  businessUser: User | null;
  supabaseUser: SupabaseUser | null;
  activeProfile: 'personal' | 'business' | null;
  login: (email, password) => Promise<any>;
  signUp: (email, password) => Promise<any>;
  logout: (profileType?: 'personal' | 'business') => void;
  switchProfile: (profileType: 'personal' | 'business') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase = createClient();
  const [personalUser, setPersonalUser] = useState<User | null>(null);
  const [businessUser, setBusinessUser] = useState<User | null>(null);
  const [activeProfile, setActiveProfile] = useState<'personal' | 'business' | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [supabaseUser, setSupabaseUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    setIsClient(true);
    if (!supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSupabaseUser(session?.user ?? null);
      if (session?.user) {
        // Fetch user profiles from the database
        const { data, error } = await supabase.from('profiles').select('*').eq('user_id', session.user.id);

        if (error) {
          console.error('Error fetching profiles:', error);
          return;
        }

        const personal = data.find(p => p.profile_type === 'personal');
        const business = data.find(p => p.profile_type === 'business');

        if(personal) {
          const pUser: User = { userType: 'personal' };
          setPersonalUser(pUser);
        }
        if(business) {
          const bUser: User = { userType: 'business', businessSlug: business.slug };
          setBusinessUser(bUser);
        }

        // Set active profile
        const storedActiveProfile = localStorage.getItem('activeProfile') as 'personal' | 'business' | null;
        if (storedActiveProfile && ((storedActiveProfile === 'personal' && personal) || (storedActiveProfile === 'business' && business))) {
          setActiveProfile(storedActiveProfile);
        } else if (personal) {
          setActiveProfile('personal');
        } else if (business) {
          setActiveProfile('business');
        }

      } else {
        setPersonalUser(null);
        setBusinessUser(null);
        setActiveProfile(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  const login = async (email, password) => {
    if (!supabase) throw new Error("Supabase is not configured.");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      console.error('Login error:', error.message);
      throw error;
    }
    return data;
  };
  
  const signUp = async (email, password) => {
    if (!supabase) throw new Error("Supabase is not configured.");
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      console.error('Sign up error:', error.message);
      throw error;
    }
    return data;
  };

  const logout = async (profileType?: 'personal' | 'business') => {
      if (!supabase) return;
      await supabase.auth.signOut();
      setPersonalUser(null);
      setBusinessUser(null);
      setActiveProfile(null);
      localStorage.removeItem('activeProfile');
  };

  const switchProfile = (profileType: 'personal' | 'business') => {
      if ((profileType === 'personal' && personalUser) || (profileType === 'business' && businessUser)) {
          localStorage.setItem('activeProfile', profileType);
          setActiveProfile(profileType);
      }
  }

  const isLoggedIn = !!personalUser || !!businessUser;
  const user = activeProfile === 'business' ? businessUser : personalUser;

  // Prevent rendering on the server where localStorage is not available
  if (!isClient) {
    return null;
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, personalUser, businessUser, supabaseUser, activeProfile, login, signUp, logout, switchProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
