// Firebase: login (Authentication) + saving (Firestore).
// Needs firebase-config.js (copy firebase-config.example.js and paste your own config).
// If firebase-config.js is missing, the pages fall back to "preview mode" (saves in the browser only).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const onAuth = (cb) => onAuthStateChanged(auth, cb);
export const logout = () => signOut(auth);

// users/{uid}: a record of each signed-in user (no passwords are ever stored here)
export function recordLogin(user, isNew) {
  const data = { uid: user.uid, email: user.email, lastLogin: serverTimestamp() };
  if (isNew) data.createdAt = serverTimestamp();
  return setDoc(doc(db, "users", user.uid), data, { merge: true });
}

export async function signUp(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  try { await recordLogin(cred.user, true); } catch (e) { console.error("Could not save the user record:", e); }
  return cred.user;
}

export async function logIn(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  try { await recordLogin(cred.user, false); } catch (e) { console.error("Could not save the user record:", e); }
  return cred.user;
}

// players/{uid}: the saved game (coins, stations, upgrades, location, last saved time)
export async function loadGame(uid) {
  const snap = await getDoc(doc(db, "players", uid));
  return snap.exists() ? snap.data() : null;
}

export function saveGame(uid, state) {
  return setDoc(doc(db, "players", uid), JSON.parse(JSON.stringify(state)));
}
