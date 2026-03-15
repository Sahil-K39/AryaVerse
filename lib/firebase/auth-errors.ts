import type { FirebaseError } from "firebase/app";

interface AuthErrorDescriptor {
  message: string;
  ctaHref?: string;
  ctaLabel?: string;
}

type AuthFlow = "login" | "signup";

function getFirebaseErrorCode(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "code" in error &&
    typeof (error as FirebaseError).code === "string"
  ) {
    return (error as FirebaseError).code;
  }

  return null;
}

export function formatFirebaseAuthError(
  error: unknown,
  flow: AuthFlow,
  email?: string,
): AuthErrorDescriptor {
  const normalizedEmail = email?.trim() || "";
  const loginHref = normalizedEmail
    ? `/login?email=${encodeURIComponent(normalizedEmail)}`
    : "/login";
  const signupHref = normalizedEmail
    ? `/signup?email=${encodeURIComponent(normalizedEmail)}`
    : "/signup";
  const code = getFirebaseErrorCode(error);

  switch (code) {
    case "auth/email-already-in-use":
      return {
        message:
          "This email already has an AdSpark account. Log in instead or use a different email to create a new one.",
        ctaHref: loginHref,
        ctaLabel: "Go to login",
      };
    case "auth/invalid-email":
      return {
        message: "Enter a valid email address to continue.",
      };
    case "auth/weak-password":
      return {
        message: "Use a stronger password with at least 6 characters.",
      };
    case "auth/operation-not-allowed":
      return {
        message:
          "Email/password sign-in is not enabled in Firebase yet. Turn it on in the Firebase console to continue.",
      };
    case "auth/invalid-credential":
      return flow === "login"
        ? {
            message:
              "That email or password doesn’t match an existing account. Try again or create a new account.",
            ctaHref: signupHref,
            ctaLabel: "Create account",
          }
        : {
            message: "We couldn’t verify those details. Please review them and try again.",
          };
    case "auth/user-not-found":
      return {
        message: "No account exists for this email yet. Create one to get started.",
        ctaHref: signupHref,
        ctaLabel: "Create account",
      };
    case "auth/wrong-password":
      return {
        message: "That password looks incorrect. Try again and make sure Caps Lock is off.",
      };
    case "auth/too-many-requests":
      return {
        message:
          "Too many attempts were made just now. Wait a moment and try again.",
      };
    case "auth/network-request-failed":
      return {
        message:
          "Firebase Auth is temporarily unreachable. Refresh the page and try again in a moment.",
      };
    default:
      return {
        message:
          error instanceof Error
            ? error.message
            : `Unable to ${flow === "signup" ? "create your account" : "sign in"} right now.`,
      };
  }
}
