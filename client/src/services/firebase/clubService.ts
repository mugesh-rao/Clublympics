import {
  collection,
  getDocs,
  query,
  where,
  addDoc,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./config";

export interface Club {
  id: string;
  name: string;
  city: string;
  members: number;
  points: number;
  status: "Active" | "Inactive";
  createdAt: string;
  updatedAt: string;
}

export interface ClubFormData {
  name: string;
  city: string;
  members: number;
  points: number;
  status: "Active" | "Inactive";
}

const CLUBS_COLLECTION = collection(db, "clubs");

const toISOString = (value: unknown): string => {
  if (!value) return "";
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;
  return "";
};

const mapClub = (snapshot: any): Club => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    name: data.name ?? "",
    city: data.city ?? "",
    members: Number(data.members ?? 0),
    points: Number(data.points ?? 0),
    status: data.status ?? "Active",
    createdAt: toISOString(data.createdAt),
    updatedAt: toISOString(data.updatedAt),
  };
};

class ClubService {
  async listClubs(status?: "Active" | "Inactive"): Promise<Club[]> {
    const q = status
      ? query(CLUBS_COLLECTION, where("status", "==", status))
      : CLUBS_COLLECTION;
    const snapshot = await getDocs(q);
    return snapshot.docs.map(mapClub);
  }

  async createClub(data: ClubFormData): Promise<Club> {
    const payload = {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    const docRef = await addDoc(CLUBS_COLLECTION, payload);
    const created = await getDoc(docRef);
    return mapClub(created);
  }

  async updateClub(id: string, data: Partial<ClubFormData>): Promise<Club> {
    const docRef = doc(db, "clubs", id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) throw new Error("Club not found");
    await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    const updated = await getDoc(docRef);
    return mapClub(updated);
  }

  async deleteClub(id: string): Promise<void> {
    const docRef = doc(db, "clubs", id);
    await deleteDoc(docRef);
  }
}

export default new ClubService();

