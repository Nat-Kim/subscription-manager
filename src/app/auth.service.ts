import { Injectable, signal } from '@angular/core';
import {
  createClient,
  SupabaseClient,
  User,
  Session
} from '@supabase/supabase-js';

import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  supabase: SupabaseClient = createClient(
    environment.supabaseUrl,
    environment.supabaseKey
  );

  // Reactive user signal
  user = signal<User | null>(null);

  // Reactive session signal
  session = signal<Session | null>(null);

  constructor() {

    // Get current session on refresh
    this.supabase.auth.getSession().then(({ data }) => {
      this.session.set(data.session);
      this.user.set(data.session?.user ?? null);
    });

    // Listen for auth changes
    this.supabase.auth.onAuthStateChange((_event, session) => {
      this.session.set(session);
      this.user.set(session?.user ?? null);
    });
  }

  // Get current user immediately
  get currentUser(): User | null {
    return this.user();
  }

  // Sign Up
  async signUp(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      throw error;
    }

    return data;
  }

  // Login
  async login(email: string, password: string) {
    const { data, error } =
      await this.supabase.auth.signInWithPassword({
        email,
        password
      });

    if (error) {
      throw error;
    }

    return data;
  }

  // Google OAuth Login
  async loginWithGoogle() {
    const { data, error } =
      await this.supabase.auth.signInWithOAuth({
        provider: 'google'
      });

    if (error) {
      throw error;
    }

    return data;
  }

  // Reset Password
  async resetPassword(email: string) {
    const { data, error } =
      await this.supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'http://localhost:4200/reset-password'
      });

    if (error) {
      throw error;
    }

    return data;
  }

  // Logout
  async logout() {
    const { error } = await this.supabase.auth.signOut();

    if (error) {
      throw error;
    }
  }
}