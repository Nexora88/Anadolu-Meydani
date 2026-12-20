import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const uid = process.argv[2];
const projectId = process.env.FIREBASE_PROJECT_ID;

if (!uid || !projectId) {
  console.error("Usage: FIREBASE_PROJECT_ID=your-project-id GOOGLE_APPLICATION_CREDENTIALS=/secure/service-account.json node scripts/set-admin-claim.mjs <firebase-auth-uid>");
  process.exit(1);
}

initializeApp({ credential: applicationDefault(), projectId });
const auth = getAuth();
const user = await auth.getUser(uid);
await auth.setCustomUserClaims(uid, { ...(user.customClaims ?? {}), admin: true });
console.log(`Admin claim assigned to UID ${uid}. The user must sign out and sign in again (or refresh the ID token).`);
