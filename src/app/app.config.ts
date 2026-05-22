import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { routes } from './app.routes';

import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),

    provideRouter(routes),

    provideClientHydration(withEventReplay()),

    provideAnimationsAsync(),

    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: false || 'none'
        }
      }
    }),

    // 🔥 Firebase App
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyD_79op_wtHumMBxUgeWam6i6akwdkHvNc',
        authDomain: 'subscription-manager-63582.firebaseapp.com',
        projectId: 'subscription-manager-63582',
        storageBucket: 'subscription-manager-63582.firebasestorage.app',
        messagingSenderId: '573378328956',
        appId: '1:573378328956:web:2e64481212dc9d5d438cf9',
        measurementId: "G-784LSTEHSK"
      })
    ),

    // 🔥 Firestore
    provideFirestore(() => getFirestore()),

    // 🔥 Auth
    provideAuth(() => getAuth())
  ]
};
