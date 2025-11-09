import { Injectable } from '@angular/core';

const TOKEN_KEY = 'sge_token';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  removeToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
