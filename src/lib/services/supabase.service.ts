import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AppUser {
  id: string;
  email: string;
  user_metadata?: {
    name?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;
  private currentUserSubject = new BehaviorSubject<AppUser | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // You'll need to replace these with your actual Supabase credentials
    const supabaseUrl = `https://xheqqqhovpoqvhazuoxe.supabase.co`;
    const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhoZXFxcWhvdnBvcXZoYXp1b3hlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1OTM2MDIsImV4cCI6MjA3MzE2OTYwMn0.M3zES4TGAuIXiaWRfRD73CMtQuGw_YXgPRJZRk90cTc";
    const supabaseClient = createClient(supabaseUrl, supabaseKey);
    
    this.supabase = createClient(supabaseUrl, supabaseKey);
    
    // Listen for auth changes
    this.supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        this.currentUserSubject.next(session.user as AppUser);
      } else {
        this.currentUserSubject.next(null);
      }
    });
    
    // Check initial session
    this.checkSession();
  }

  private async checkSession() {
    try {
      const { data: { session }, error } = await this.supabase.auth.getSession();
      if (error) {
        console.error('Auth check error:', error);
      } else if (session?.user) {
        this.currentUserSubject.next(session.user as AppUser);
      }
    } catch (error) {
      console.error('Auth status check failed:', error);
    }
  }

  async signUp(email: string, password: string, name?: string) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name || ''
        }
      }
    });
    return { data, error };
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  }

  async signOut() {
    const { error } = await this.supabase.auth.signOut();
    return { error };
  }

  async resetPassword(email: string) {
    const { data, error } = await this.supabase.auth.resetPasswordForEmail(email);
    return { data, error };
  }

  getCurrentUser(): AppUser | null {
    return this.currentUserSubject.value;
  }
}
