import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<AuthUser | null>(this.readStoredUser());
  user$ = this.userSubject.asObservable();

  login(email: string, password: string): boolean {
    if (!email || !password) {
      return false;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const name = this.nameFromEmail(normalizedEmail);
    const user: AuthUser = {
      id: this.generateId(),
      name,
      email: normalizedEmail
    };
    const token = this.generateToken(normalizedEmail);

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.userSubject.next(user);

    return true;
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.userSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.userSubject.value && !!this.getToken();
  }

  private readStoredUser(): AuthUser | null {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (!storedToken) {
      return null;
    }

    const storedUser = localStorage.getItem(USER_KEY);
    if (!storedUser) {
      return null;
    }

    try {
      return JSON.parse(storedUser) as AuthUser;
    } catch {
      return null;
    }
  }

  private nameFromEmail(email: string): string {
    const raw = email.split('@')[0] || 'User';
    const cleaned = raw.replace(/[._-]+/g, ' ');
    return cleaned
      .split(' ')
      .filter(Boolean)
      .map(part => part[0].toUpperCase() + part.slice(1))
      .join(' ');
  }

  private generateToken(email: string): string {
    const base = btoa(`${email}:${Date.now()}`);
    return `fake-token.${base}.${Math.random().toString(36).slice(2, 10)}`;
  }

  private generateId(): string {
    return `user_${Math.random().toString(36).slice(2, 10)}`;
  }
}
