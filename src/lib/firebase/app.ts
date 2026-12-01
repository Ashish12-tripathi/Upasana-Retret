import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";

import { getFirebaseConfig } from "./config";

/**
 * Returns the shared Firebase app, initialising it on first use.
 * Lazy so that builds and pages that don't use Firebase never need its env vars.
 * Add service getters (e.g. getFirestore(getFirebaseApp())) next to this file when needed.
 */
export function getFirebaseApp(): FirebaseApp {
  return getApps().length > 0 ? getApp() : initializeApp(getFirebaseConfig());
}
