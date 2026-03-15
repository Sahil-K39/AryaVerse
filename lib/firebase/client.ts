import type { FirebaseApp } from "firebase/app";
import { getApp, getApps, initializeApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import { connectAuthEmulator, getAuth } from "firebase/auth";

let firebaseApp: FirebaseApp | null = null;
let firebaseAuth: Auth | null = null;
let authEmulatorConnected = false;

const FIREBASE_CONFIG_ENV_KEY_MAP = {
  apiKey: "NEXT_PUBLIC_FIREBASE_API_KEY",
  authDomain: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  projectId: "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  storageBucket: "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
  appId: "NEXT_PUBLIC_FIREBASE_APP_ID",
} as const;

function getFirebaseConfig() {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
}

function isPlaceholderValue(value: string | undefined) {
  if (!value) {
    return true;
  }

  return /your_|your-project|firebase-adminsdk|^\.\.\.$/i.test(value);
}

export function getFirebaseClientConfigError() {
  const firebaseConfig = getFirebaseConfig();
  const missingOrPlaceholderKeys = Object.entries(firebaseConfig)
    .filter(([, value]) => isPlaceholderValue(value))
    .map(
      ([key]) =>
        FIREBASE_CONFIG_ENV_KEY_MAP[
          key as keyof typeof FIREBASE_CONFIG_ENV_KEY_MAP
        ],
    );

  if (!missingOrPlaceholderKeys.length) {
    return null;
  }

  return `Firebase Auth is not configured. Add valid ${missingOrPlaceholderKeys.join(", ")} values to .env.local and restart the dev server.`;
}

export function isFirebaseClientConfigured() {
  return getFirebaseClientConfigError() === null;
}

function shouldUseFirebaseEmulators() {
  return process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS === "true";
}

function getAuthEmulatorUrl() {
  const host =
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

  return host.startsWith("http://") || host.startsWith("https://")
    ? host
    : `http://${host}`;
}

export function getFirebaseClientApp() {
  if (typeof window === "undefined") {
    throw new Error("Firebase client app can only be initialized in the browser.");
  }

  const configError = getFirebaseClientConfigError();

  if (configError) {
    throw new Error(configError);
  }

  if (!firebaseApp) {
    firebaseApp = getApps().length ? getApp() : initializeApp(getFirebaseConfig());
  }

  return firebaseApp;
}

export function getClientAuth() {
  if (typeof window === "undefined") {
    throw new Error("Firebase Auth can only be initialized in the browser.");
  }

  if (!firebaseAuth) {
    firebaseAuth = getAuth(getFirebaseClientApp());
  }

  if (shouldUseFirebaseEmulators() && !authEmulatorConnected) {
    connectAuthEmulator(firebaseAuth, getAuthEmulatorUrl(), {
      disableWarnings: true,
    });
    authEmulatorConnected = true;
  }

  return firebaseAuth;
}
