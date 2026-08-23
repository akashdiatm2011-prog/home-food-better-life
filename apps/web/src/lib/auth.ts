import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export type AppRole = "buyer" | "vendor" | "admin" | "delivery_partner";

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  role: AppRole;
}

export const roleHome: Record<AppRole, string> = {
  buyer: "/buyer",
  vendor: "/seller",
  admin: "/admin",
  delivery_partner: "/delivery",
};

export async function getUserProfile(user: User): Promise<UserProfile | null> {
  const { database } = getFirebaseClients();
  const snapshot = await getDoc(doc(database, "users", user.uid));

  if (!snapshot.exists()) {
    return null;
  }

  const data = snapshot.data();
  if (!isAppRole(data.role)) {
    throw new Error("This account has an invalid role profile.");
  }

  return {
    id: user.uid,
    displayName: typeof data.displayName === "string" ? data.displayName : user.displayName || "FoodFlow user",
    email: typeof data.email === "string" ? data.email : user.email || "",
    role: data.role,
  };
}

export async function registerWithEmail(input: {
  displayName: string;
  email: string;
  password: string;
  role: Extract<AppRole, "buyer" | "vendor">;
}): Promise<UserProfile> {
  const { authentication, database } = getFirebaseClients();
  const credential = await createUserWithEmailAndPassword(authentication, input.email, input.password);
  const profile: UserProfile = {
    id: credential.user.uid,
    displayName: input.displayName.trim(),
    email: credential.user.email || input.email,
    role: input.role,
  };

  await setDoc(doc(database, "users", profile.id), {
    ...profile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return profile;
}

export async function signInWithEmail(email: string, password: string): Promise<UserProfile | null> {
  const { authentication } = getFirebaseClients();
  const credential = await signInWithEmailAndPassword(authentication, email, password);
  return getUserProfile(credential.user);
}

export function signOutUser() {
  return signOut(getFirebaseClients().authentication);
}

function getFirebaseClients() {
  if (!auth || !db) {
    throw new Error("Firebase is not configured. Add the values from apps/web/.env.example to apps/web/.env.local and restart the server.");
  }
  return { authentication: auth, database: db };
}

function isAppRole(value: unknown): value is AppRole {
  return value === "buyer" || value === "vendor" || value === "admin" || value === "delivery_partner";
}
