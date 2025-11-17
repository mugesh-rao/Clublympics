import {
  collection,
  doc,
  DocumentSnapshot,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";

export interface AthleteProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  gender: string;
  status?: "Active" | "Inactive";
  createdAt?: Date;
  updatedAt?: Date;
}

const ATHLETES_COLLECTION = "athletes";

const sanitizeKey = (value: string): string =>
  value.trim().toLowerCase().replace(/[^a-z0-9]/g, "_");

const normalizePhone = (phone: string): string =>
  phone.replace(/\D/g, "");

const mapSnapshotToAthlete = (snapshot: DocumentSnapshot): AthleteProfile => {
  const data = snapshot.data() as Record<string, any>;
  return {
    id: snapshot.id,
    name: data.name ?? "",
    email: data.email ?? "",
    phone: data.phone ?? "",
    city: data.city ?? "",
    gender: data.gender ?? "",
    status: data.status ?? "Active",
    createdAt: data.createdAt?.toDate?.() ?? data.createdAt,
    updatedAt: data.updatedAt?.toDate?.() ?? data.updatedAt,
  };
};

export const athleteService = {
  async upsertAthlete(profile: Omit<AthleteProfile, "id" | "createdAt" | "updatedAt">) {
    const normalizedPhone = normalizePhone(profile.phone);
    if (normalizedPhone.length !== 10) {
      throw new Error("Invalid phone number. Expected 10 digits.");
    }
    const docId = sanitizeKey(normalizedPhone);
    const docRef = doc(db, ATHLETES_COLLECTION, docId);
    const existing = await getDoc(docRef);
    const existingData = existing.exists() ? existing.data() : {};

    const normalizedProfile = {
      name: profile.name.trim(),
      email: profile.email.trim().toLowerCase(),
      phone: normalizedPhone,
      city: profile.city,
      gender: profile.gender,
    };

    await setDoc(
      docRef,
      {
        ...normalizedProfile,
        updatedAt: serverTimestamp(),
        createdAt: existingData?.createdAt ?? serverTimestamp(),
      },
      { merge: true },
    );

    const updated = await getDoc(docRef);
    return mapSnapshotToAthlete(updated);
  },

  async getAthleteByEmail(email: string): Promise<AthleteProfile | null> {
    const athletesRef = collection(db, ATHLETES_COLLECTION);
    const normalizedEmail = email.trim().toLowerCase();
    const emailQuery = query(athletesRef, where("email", "==", normalizedEmail));
    const snapshot = await getDocs(emailQuery);

    if (snapshot.empty) {
      return null;
    }

    return mapSnapshotToAthlete(snapshot.docs[0]);
  },

  async getAthleteByPhone(phone: string): Promise<AthleteProfile | null> {
    const normalizedPhone = normalizePhone(phone);
    if (normalizedPhone.length !== 10) {
      return null;
    }

    const docRef = doc(db, ATHLETES_COLLECTION, sanitizeKey(normalizedPhone));
    const snapshot = await getDoc(docRef);
    return snapshot.exists() ? mapSnapshotToAthlete(snapshot) : null;
  },

  async listAthletes(): Promise<AthleteProfile[]> {
    const snapshot = await getDocs(collection(db, ATHLETES_COLLECTION));
    return snapshot.docs.map(mapSnapshotToAthlete);
  },
};

export default athleteService;

