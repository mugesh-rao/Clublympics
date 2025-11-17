import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";

export type WinnerType = "Athlete" | "Club";
export type WinnerBannerStatus = "Active" | "Inactive";

export interface WinnerBanner {
  id: string;
  eventId: string;
  eventName: string;
  winnerName: string;
  winnerType: WinnerType;
  displayFrom?: string;
  displayTo?: string;
  status: WinnerBannerStatus;
  createdAt: string;
  updatedAt: string;
}

export interface WinnerBannerPayload {
  eventId: string;
  eventName: string;
  winnerName: string;
  winnerType: WinnerType;
  displayFrom?: string;
  displayTo?: string;
}

const COLLECTION = collection(db, "winnerBanners");

const toISOString = (value: unknown): string => {
  if (!value) return "";
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;
  return "";
};

const mapBanner = (snapshot: any): WinnerBanner => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    eventId: data.eventId ?? "",
    eventName: data.eventName ?? "",
    winnerName: data.winnerName ?? "",
    winnerType: data.winnerType ?? "Athlete",
    displayFrom: data.displayFrom ?? "",
    displayTo: data.displayTo ?? "",
    status: data.status ?? "Active",
    createdAt: toISOString(data.createdAt),
    updatedAt: toISOString(data.updatedAt),
  };
};

class WinnerBannerService {
  async listBanners(status?: WinnerBannerStatus): Promise<WinnerBanner[]> {
    const baseQuery =
      typeof status !== "undefined"
        ? query(COLLECTION, where("status", "==", status), orderBy("createdAt", "desc"))
        : query(COLLECTION, orderBy("createdAt", "desc"));

    const snapshot = await getDocs(baseQuery);
    return snapshot.docs.map(mapBanner);
  }

  async createBanner(payload: WinnerBannerPayload): Promise<WinnerBanner> {
    const ref = await addDoc(COLLECTION, {
      ...payload,
      status: "Active" as WinnerBannerStatus,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const created = await getDoc(ref);
    return mapBanner(created);
  }

  async updateBannerStatus(id: string, status: WinnerBannerStatus): Promise<WinnerBanner> {
    const ref = doc(db, "winnerBanners", id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) {
      throw new Error("Winner banner not found");
    }

    await updateDoc(ref, { status, updatedAt: serverTimestamp() });
    const updated = await getDoc(ref);
    return mapBanner(updated);
  }

  async deleteBanner(id: string): Promise<void> {
    await deleteDoc(doc(db, "winnerBanners", id));
  }
}

export default new WinnerBannerService();

