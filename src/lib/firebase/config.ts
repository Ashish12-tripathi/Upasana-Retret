import type { FirebaseOptions } from "firebase/app";

/**
 * Firebase web config, read from public env vars (see `.env.example`).
 * Each `process.env.NEXT_PUBLIC_*` access must stay literal so Next.js can inline it.
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
} satisfies FirebaseOptions;

const REQUIRED_KEYS = ["apiKey", "authDomain", "projectId", "appId"] as const;

export function isFirebaseConfigured(): boolean {
  return REQUIRED_KEYS.every((key) => Boolean(firebaseConfig[key]));
}

export function getFirebaseConfig(): FirebaseOptions {
  const missing = REQUIRED_KEYS.filter((key) => !firebaseConfig[key]);
  if (missing.length > 0) {
    throw new Error(
      `Firebase is not configured. Missing: ${missing.join(", ")}. ` +
        " .env.local and fill in the values.",
    );
  }
  return firebaseConfig;
}
