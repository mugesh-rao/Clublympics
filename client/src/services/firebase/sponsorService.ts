import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";

export interface Sponsor {
  id: string;
  name: string;
  tier: "Gold" | "Silver" | "Bronze";
  website: string;
  logoUrl?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  status: "Active" | "Inactive";
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SponsorFormData {
  name: string;
  tier: "Gold" | "Silver" | "Bronze";
  website: string;
  logoUrl?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  status: "Active" | "Inactive";
  description?: string;
}

export interface SponsorFilters {
  tier?: string;
  status?: string;
  search?: string;
}

const SPONSORS_COLLECTION = collection(db, "sponsors");

const toISOString = (value: unknown): string => {
  if (!value) return "";
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "string") {
    return value;
  }
  return "";
};

const mapSponsor = (snapshot: any): Sponsor => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    name: data.name ?? "",
    tier: data.tier ?? "Bronze",
    website: data.website ?? "",
    logoUrl: data.logoUrl ?? "",
    contactPerson: data.contactPerson ?? "",
    email: data.email ?? "",
    phone: data.phone ?? "",
    status: data.status ?? "Active",
    description: data.description ?? "",
    createdAt: toISOString(data.createdAt),
    updatedAt: toISOString(data.updatedAt),
  };
};

class SponsorService {
  async listSponsors(filters: SponsorFilters = {}): Promise<Sponsor[]> {
    const conditions = [];
    if (filters.tier) {
      conditions.push(where("tier", "==", filters.tier));
    }
    if (filters.status) {
      conditions.push(where("status", "==", filters.status));
    }

    const sponsorQuery =
      conditions.length > 0
        ? query(SPONSORS_COLLECTION, ...conditions)
        : query(SPONSORS_COLLECTION);

    const snapshot = await getDocs(sponsorQuery);
    let sponsors = snapshot.docs.map(mapSponsor);

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      sponsors = sponsors.filter(
        (sponsor) =>
          sponsor.name.toLowerCase().includes(searchLower) ||
          sponsor.website.toLowerCase().includes(searchLower) ||
          sponsor.contactPerson?.toLowerCase().includes(searchLower),
      );
    }

    return sponsors;
  }

  async getSponsorById(id: string): Promise<Sponsor | null> {
    const docRef = doc(db, "sponsors", id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return mapSponsor(snapshot);
  }

  async createSponsor(data: SponsorFormData): Promise<Sponsor> {
    const payload = {
      name: data.name.trim(),
      tier: data.tier,
      website: data.website.trim(),
      logoUrl: data.logoUrl?.trim() ?? "",
      contactPerson: data.contactPerson?.trim() ?? "",
      email: data.email?.trim() ?? "",
      phone: data.phone?.trim() ?? "",
      status: data.status,
      description: data.description ?? "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const docRef = await addDoc(SPONSORS_COLLECTION, payload);
    const created = await getDoc(docRef);
    return mapSponsor(created);
  }

  async updateSponsor(id: string, data: Partial<SponsorFormData>): Promise<Sponsor> {
    const docRef = doc(db, "sponsors", id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
      throw new Error("Sponsor not found");
    }

    const payload: Record<string, any> = {
      updatedAt: serverTimestamp(),
    };

    if (data.name !== undefined) payload.name = data.name.trim();
    if (data.tier !== undefined) payload.tier = data.tier;
    if (data.website !== undefined) payload.website = data.website.trim();
    if (data.logoUrl !== undefined) payload.logoUrl = data.logoUrl.trim();
    if (data.contactPerson !== undefined) payload.contactPerson = data.contactPerson.trim();
    if (data.email !== undefined) payload.email = data.email.trim();
    if (data.phone !== undefined) payload.phone = data.phone.trim();
    if (data.status !== undefined) payload.status = data.status;
    if (data.description !== undefined) payload.description = data.description;

    await updateDoc(docRef, payload);
    const updated = await getDoc(docRef);
    return mapSponsor(updated);
  }

  async deleteSponsor(id: string): Promise<void> {
    const docRef = doc(db, "sponsors", id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
      throw new Error("Sponsor not found");
    }
    await deleteDoc(docRef);
  }
}

export default new SponsorService();
