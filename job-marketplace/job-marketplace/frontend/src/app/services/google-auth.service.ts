import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, Subject } from 'rxjs';

declare const google: any;

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
}

@Injectable({
  providedIn: 'root'
})
export class GoogleAuthService {
  private googleAuth: any;
  private authSubject = new Subject<GoogleUser | null>();
  
  // Thay đổi thành Google Client ID thực tế của bạn
  private clientId = '1234567890-abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.initGoogleAuth();
    }
  }

  private async initGoogleAuth(): Promise<void> {
    try {
      await this.loadGoogleScript();
      
      google.accounts.id.initialize({
        client_id: this.clientId,
        callback: (response: any) => this.handleCredentialResponse(response),
        auto_select: false,
        cancel_on_tap_outside: true
      });
      
      console.log('Google Auth initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Google Auth:', error);
    }
  }

  private loadGoogleScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof google !== 'undefined') {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        // Wait a bit for google object to be available
        setTimeout(resolve, 100);
      };
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  private handleCredentialResponse(response: any): void {
    try {
      const token = response.credential;
      const payload = this.parseJwt(token);
      
      const user: GoogleUser = {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        given_name: payload.given_name,
        family_name: payload.family_name
      };

      this.authSubject.next(user);
    } catch (error) {
      console.error('Error handling credential response:', error);
      this.authSubject.next(null);
    }
  }

  private parseJwt(token: string): any {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error parsing JWT:', error);
      return null;
    }
  }

  signIn(): void {
    if (typeof google !== 'undefined' && google.accounts) {
      google.accounts.id.prompt((notification: any) => {
        if (notification.isNotDisplayed()) {
          console.log('Google Sign-In prompt not displayed');
        }
        if (notification.isSkippedMoment()) {
          console.log('Google Sign-In prompt skipped');
        }
      });
    } else {
      console.error('Google Sign-In not loaded');
    }
  }

  renderButton(element: HTMLElement): void {
    if (typeof google !== 'undefined' && google.accounts) {
      google.accounts.id.renderButton(element, {
        theme: 'outline',
        size: 'large',
        width: '100%',
        text: 'signin_with',
        shape: 'rectangular'
      });
    }
  }

  getAuthObservable(): Observable<GoogleUser | null> {
    return this.authSubject.asObservable();
  }

  signOut(): void {
    if (typeof google !== 'undefined' && google.accounts) {
      google.accounts.id.disableAutoSelect();
    }
    this.authSubject.next(null);
  }
}
